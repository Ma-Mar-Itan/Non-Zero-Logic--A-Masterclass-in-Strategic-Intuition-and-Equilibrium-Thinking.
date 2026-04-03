import os
import shutil
import markdown
from jinja2 import Environment, FileSystemLoader

# Configuration paths
SRC_DIR = 'src'
CONTENT_DIR = os.path.join(SRC_DIR, 'content')
TEMPLATE_DIR = os.path.join(SRC_DIR, 'templates')
DIST_DIR = 'docs'

def build_site():
    print("Starting build process...")
    
    # 1. Ensure output directory exists
    if not os.path.exists(DIST_DIR):
        os.makedirs(DIST_DIR)
        print(f"  -> Created output directory: {DIST_DIR}")
    
    # 2. Set up Jinja2 environment
    try:
        env = Environment(loader=FileSystemLoader(TEMPLATE_DIR))
        base_template = env.get_template('_base.html')
    except Exception as e:
        print(f"  -> ERROR loading templates: {e}")
        return
    
    # 3. Configure Markdown
    md = markdown.Markdown(extensions=['tables', 'fenced_code', 'attr_list'])

    # 4. Process each Markdown file
    if os.path.exists(CONTENT_DIR):
        markdown_files = [f for f in os.listdir(CONTENT_DIR) if f.endswith('.md')]
        if not markdown_files:
            print(f"  -> WARNING: No .md files found in {CONTENT_DIR}")
            
        for filename in markdown_files:
            filepath = os.path.join(CONTENT_DIR, filename)
            
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
                
            # Convert Markdown to HTML
            html_content = md.convert(content)
            
            # Format page title based on filename
            page_title = filename.replace('.md', '').title()
            if page_title == 'Index':
                page_title = 'Home'
                
            # Render Jinja template
            final_html = base_template.render(
                title=f"{page_title} - Non-Zero-Logic",
                content=html_content,
                current_page=filename.replace('.md', '')
            )
            
            # Write to dist folder
            output_filename = filename.replace('.md', '.html')
            output_path = os.path.join(DIST_DIR, output_filename)
            
            with open(output_path, 'w', encoding='utf-8') as f:
                f.write(final_html)
                
            print(f"  -> Built HTML page: {output_filename}")
    else:
        print(f"  -> ERROR: Content directory '{CONTENT_DIR}' not found. Create it and add Markdown files.")

    # 5. Copy the entire assets directory (images, js) to the dist folder
    src_assets = os.path.join(SRC_DIR, 'assets')
    dist_assets = os.path.join(DIST_DIR, 'assets')
    
    if os.path.exists(src_assets):
        if os.path.exists(dist_assets):
            shutil.rmtree(dist_assets) # Clear old assets to ensure freshness
        shutil.copytree(src_assets, dist_assets)
        print("  -> Successfully copied /assets directory (Images and JS).")
    else:
        print(f"  -> WARNING: Assets directory '{src_assets}' not found. No assets copied.")

    print("Build complete. Check your '/dist' directory!")

if __name__ == "__main__":
    build_site()