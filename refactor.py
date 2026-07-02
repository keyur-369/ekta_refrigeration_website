import re
import os

file_path = r"d:\shop website\ekta-refrigeration-electricals.html"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Extract CSS
style_pattern = re.compile(r"\n\s*<style>(.*?)</style>", re.DOTALL)
style_match = style_pattern.search(content)
if style_match:
    css_content = style_match.group(1).strip()
    with open(r"d:\shop website\style.css", "w", encoding="utf-8") as f:
        f.write(css_content)
    # Replace <style> block
    content = content[:style_match.start()] + '\n  <link rel="stylesheet" href="style.css">' + content[style_match.end():]

# Extract JS
script_pattern = re.compile(r"\n\s*<script>(.*?)</script>", re.DOTALL)
script_match = script_pattern.search(content)
if script_match:
    js_content = script_match.group(1).strip()
    with open(r"d:\shop website\script.js", "w", encoding="utf-8") as f:
        f.write(js_content)
    # Replace <script> block
    content = content[:script_match.start()] + '\n  <script src="script.js"></script>' + content[script_match.end():]

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)
print("Refactoring complete.")
