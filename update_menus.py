import glob
import re

files = glob.glob('/home/abhishek/Documents/shreedeo/*.html')

new_menu_html = """                    <div class="dropdown-menu">
                        <div class="dropdown-submenu">
                            <button type="button" class="submenu-toggle">Execution <span class="submenu-arrow">▶</span></button>
                            <div class="submenu-menu">
                                <a href="bada-talab.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Bada Talab</a>
                                <a href="gandhi-shivir.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Gandhi Shivir</a>
                                <a href="lakshmi-niwas.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Lakshmi Niwas</a>
                                <a href="maluti-temple.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Maluti Temple</a>
                                <a href="old-birsa-munda-jail.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Old Birsa Munda Jail</a>
                                <a href="sadar-hospital.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Sadar Hospital</a>
                                <a href="tagore-hill.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Tagore Hill</a>
                            </div>
                        </div>
                        <div class="dropdown-submenu">
                            <button type="button" class="submenu-toggle">Site study <span class="submenu-arrow">▶</span></button>
                            <div class="submenu-menu">
                                <a href="rajmahal.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Rajmahal</a>
                                <a href="teliyagarh-fort.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Teliyagarh Fort</a>
                                <a href="megalith-site.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Megalith Site</a>
                                <a href="rock-art.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Rock Art</a>
                                <a href="dev-temple.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Dev Temple</a>
                                <a href="umga-temple.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Umga Temple</a>
                                <a href="raja-ghat.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Raja Ghat</a>
                                <a href="old-gymnasium.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Old Gymnasium</a>
                            </div>
                        </div>
                        <div class="dropdown-submenu">
                            <button type="button" class="submenu-toggle">DPR <span class="submenu-arrow">▶</span></button>
                            <div class="submenu-menu">
                                <a href="shahpur-fort.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Shahpur Fort</a>
                                <a href="dutch-cemetary.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Dutch Cemetary</a>
                                <a href="palamu-fort.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Palamu Fort</a>
                                <a href="bit-lalpur-extension.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- BIT Lalpur Extension</a>
                                <a href="kashi-vishwanatha.html" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Kashi Vishwanatha</a>
                                <a href="Inspection%20Note%20Udaipur.pdf" target="_blank" rel="noopener" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Udaipur Inspection Note</a>
                                <a href="buddha%20temple%20gola%20inspection%20report.pdf" target="_blank" rel="noopener" style="padding: 0.4rem 1.2rem; font-size: 0.85rem;">- Buddha Temple Gola Inspection</a>
                            </div>
                        </div>
                    </div>"""

for filepath in files:
    with open(filepath, 'r') as f:
        content = f.read()

    # The dropdown-menu div is self-contained. It starts with <div class="dropdown-menu"> inside <div class="dropdown">
    # Let's match from <div class="dropdown-menu"> up to but not including </div>\n                </div>\n                <a class="nav-link" href="contact.html">Contact</a>
    
    # We can use regex with DOTALL to replace contents of <div class="dropdown-menu"> ... </div>
    pattern = re.compile(r'<div class="dropdown-menu">.*?</div>\n\s*</div>\n\s*<a class="nav-link" href="contact.html">', re.DOTALL)
    
    # The replacement should include the new menu, closing div for dropdown, and the contact link
    replacement = new_menu_html + '\n                </div>\n                <a class="nav-link" href="contact.html">'
    
    new_content, count = pattern.subn(replacement, content)
    
    if count > 0:
        with open(filepath, 'w') as f:
            f.write(new_content)
        print(f"Updated {filepath}")
    else:
        print(f"Skipping {filepath} - no match found")
