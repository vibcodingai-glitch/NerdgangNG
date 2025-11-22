"""
Script to update all pages with Navigation component.
This replaces inline navigation with the responsive Navigation component.
"""

import re

# File paths
files = [
    '/Users/abdulrahmanisah/Documents/Test/app/about/page.tsx',
    '/Users/abdulrahmanisah/Documents/Test/app/bookclub/page.tsx',
    '/Users/abdulrahmanisah/Documents/Test/app/browse-episodes/page.tsx',
    '/Users/abdulrahmanisah/Documents/Test/app/contact/page.tsx',
    '/Users/abdulrahmanisah/Documents/Test/app/support/page.tsx',
]

for file_path in files:
    print(f"\nProcessing: {file_path}")
    
    with open(file_path, 'r') as f:
        content = f.read()
    
    # Add Navigation import if not present
    if "import Navigation from '@/components/Navigation';" not in content:
        # Find the last import statement
        import_pattern = r"(import .+ from .+;)"
        imports = list(re.finditer(import_pattern, content))
        if imports:
            last_import = imports[-1]
            insert_pos = last_import.end()
            content = content[:insert_pos] + "\nimport Navigation from '@/components/Navigation';" + content[insert_pos:]
            print(f"  ✅ Added Navigation import")
    else:
        print(f"  ℹ️  Navigation import already exists")
    
    # Replace inline nav with <Navigation />
    # Pattern to match the entire nav section
    nav_pattern = r'<nav className="fixed top-0 w-full z-50 glass border-b border-nerd-muted/20">.*?</nav>'
    
    if re.search(nav_pattern, content, re.DOTALL):
        content = re.sub(nav_pattern, '<Navigation />', content, flags=re.DOTALL)
        print(f"  ✅ Replaced inline navigation with <Navigation /> component")
    else:
        print(f"  ⚠️  No navigation pattern found to replace")
    
    # Write back
    with open(file_path, 'w') as f:
        f.write(content)
    
    print(f"  ✅ Updated {file_path}")

print("\n✅ All pages updated successfully!")
