import { NextResponse } from 'next/server';
import { spawn, exec } from 'child_process';
import util from 'util';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const execPromise = util.promisify(exec);

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const audioUrl = searchParams.get('url');

        if (!audioUrl) {
            return NextResponse.json({ error: 'Missing audio URL' }, { status: 400 });
        }

        // Security: Validate URL protocol to prevent command injection
        try {
            const parsedUrl = new URL(audioUrl);
            if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
                throw new Error('Invalid protocol');
            }
        } catch (e) {
            return NextResponse.json({ error: 'Invalid URL provided' }, { status: 400 });
        }

        // 1. Fetch headers first to get Content-Length and Content-Type
        let totalLength = 0;
        let contentType = 'audio/mp4';
        let acceptRanges = 'bytes';

        try {
            const { stdout } = await execPromise(`curl -I -L -s "${audioUrl}"`);
            const lines = stdout.split('\n');
            for (const line of lines) {
                const lowerLine = line.toLowerCase();
                if (lowerLine.startsWith('content-length:')) {
                    const len = parseInt(line.split(':')[1].trim());
                    if (!isNaN(len)) totalLength = len;
                } else if (lowerLine.startsWith('content-type:')) {
                    contentType = line.split(':')[1].trim();
                } else if (lowerLine.startsWith('accept-ranges:')) {
                    acceptRanges = line.split(':')[1].trim();
                }
            }
        } catch (e) {
            console.error('[Audio Proxy] Failed to fetch headers:', e);
        }

        // 2. Prepare streaming response
        const range = request.headers.get('range');
        const curlArgs = ['-L', '-s', '--max-time', '600'];

        const headers: any = {
            'Content-Type': contentType,
            'Accept-Ranges': acceptRanges,
            'Cache-Control': 'public, max-age=31536000',
            'Access-Control-Allow-Origin': '*',
        };

        let status = 200;

        if (range && totalLength > 0) {
            const rangeMatch = range.match(/bytes=(\d+)-(\d*)/);
            if (rangeMatch) {
                const start = parseInt(rangeMatch[1]);
                let end = rangeMatch[2] ? parseInt(rangeMatch[2]) : totalLength - 1;

                // Ensure end is within bounds
                if (end >= totalLength) end = totalLength - 1;

                // Calculate chunk size
                const chunkSize = end - start + 1;

                headers['Content-Range'] = `bytes ${start}-${end}/${totalLength}`;
                headers['Content-Length'] = chunkSize.toString();
                status = 206;

                curlArgs.push('-r', `${start}-${end}`);
            }
        } else if (totalLength > 0) {
            headers['Content-Length'] = totalLength.toString();
        }

        curlArgs.push(audioUrl);

        const curl = spawn('curl', curlArgs);

        // Use async iterator for cleaner stream handling
        // @ts-ignore
        const iterator = curl.stdout[Symbol.asyncIterator]();

        const stream = new ReadableStream({
            async pull(controller) {
                try {
                    const { value, done } = await iterator.next();
                    if (done) {
                        controller.close();
                    } else {
                        controller.enqueue(value);
                    }
                } catch (e) {
                    controller.error(e);
                    curl.kill();
                }
            },
            cancel() {
                curl.kill();
            }
        });

        return new NextResponse(stream, {
            status: status,
            headers: headers,
        });

    } catch (error) {
        console.error('[Audio Proxy] Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch audio' },
            { status: 500 }
        );
    }
}
