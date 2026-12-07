"""Regenerate the public recruiter downloads from verified portfolio content.

Sources: the user's 27 Nov 2026 VAME CV, portfolio content master, explicit
Barakaz training statements, public project pages/source, and the confirmation
that SSTC digital-skills course materials are still in development.
"""
from pathlib import Path
from io import BytesIO
import re
import urllib.request
from reportlab.pdfgen import canvas
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Image, Table, TableStyle, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from PIL import Image as PILImage, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/downloads'
CACHE = ROOT / 'tmp/pdf-fonts'
OUT.mkdir(parents=True, exist_ok=True)
CACHE.mkdir(parents=True, exist_ok=True)
TEAL, GREEN, INK, MUTED, CREAM, LINE = map(HexColor, ['#003D3B','#216557','#09242D','#586B69','#F8F5EF','#D7DED6'])
SITE = 'https://joshua-karisa-portfolio.vercel.app'
EMAIL = 'karisajoshua33@gmail.com'

# Google Fonts supplies original TrueType outlines for PDF embedding.
css_url = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Manrope:wght@500;700&display=swap'
css = urllib.request.urlopen(urllib.request.Request(css_url, headers={'User-Agent':'Mozilla/5.0'}), timeout=30).read().decode()
for family, weight, name in [('Inter','400','Body'),('Inter','600','BodyBold'),('Manrope','500','Heading'),('Manrope','700','HeadingBold')]:
    block = next(b for b in re.findall(r'@font-face\s*\{[^}]+\}', css) if f"font-family: '{family}'" in b and f'font-weight: {weight};' in b)
    url = re.search(r'url\(([^)]+)\)',block).group(1)
    path = CACHE / (name+'.ttf')
    if not path.exists(): path.write_bytes(urllib.request.urlopen(url,timeout=30).read())
    pdfmetrics.registerFont(TTFont(name, str(path)))
pdfmetrics.registerFontFamily('Body',normal='Body',bold='BodyBold',italic='Body',boldItalic='BodyBold')
pdfmetrics.registerFontFamily('Heading',normal='Heading',bold='HeadingBold',italic='Heading',boldItalic='HeadingBold')
styles = {
 'title': ParagraphStyle('title',fontName='HeadingBold',fontSize=28,leading=33,textColor=TEAL,spaceAfter=15),
 'h1': ParagraphStyle('h1',fontName='Heading',fontSize=23,leading=29,textColor=TEAL,spaceAfter=16),
 'h2': ParagraphStyle('h2',fontName='HeadingBold',fontSize=13,leading=18,textColor=INK,spaceBefore=17,spaceAfter=8),
 'body': ParagraphStyle('body',fontName='Body',fontSize=9.5,leading=15.5,textColor=MUTED,spaceAfter=9),
 'small': ParagraphStyle('small',fontName='Body',fontSize=8,leading=13,textColor=MUTED,spaceAfter=7),
 'label': ParagraphStyle('label',fontName='BodyBold',fontSize=8,leading=12,textColor=GREEN,spaceAfter=9),
 'bullet': ParagraphStyle('bullet',fontName='Body',fontSize=9.5,leading=15,textColor=MUTED,leftIndent=10,firstLineIndent=-10,spaceAfter=5),
}
def p(text, kind='body'): return Paragraph(text,styles[kind])
def bullet(text): return p('- '+text,'bullet')
def link(label,url): return p(f'<a href="{url}" color="#216557"><u>{label}</u></a>','small')
def heading(title,body=None):
    items=[p(title,'h2')]
    if body: items.append(p(body))
    return items

def frame(c,doc):
    w,h=doc.pagesize
    c.setFillColor(CREAM);c.rect(0,0,w,h,fill=1,stroke=0)
    c.setFillColor(TEAL);c.setFont('HeadingBold',11);c.drawString(49,h-39,'Joshua Karisa')
    c.setFont('Body',7);c.setFillColor(MUTED);c.drawRightString(w-49,h-38,doc.subject)
    c.setStrokeColor(LINE);c.setLineWidth(.5);c.line(49,h-53,w-49,h-53)
    c.line(49,40,w-49,40);c.setFont('Body',7);c.drawString(49,27,EMAIL);c.drawRightString(w-49,27,f'{doc.page:02d}')
def save(name,subject,items):
    doc=SimpleDocTemplate(str(OUT/name),pagesize=(595.276,841.89),leftMargin=49,rightMargin=49,topMargin=78,bottomMargin=61,title=subject+' | Joshua Karisa',author='Joshua Karisa',subject=subject)
    doc.build(items,onFirstPage=frame,onLaterPages=frame)
def screenshot(name,width=440):
    path=ROOT/'public/images'/name
    im=PILImage.open(path); w,h=im.size
    im.thumbnail((1000,1000),PILImage.Resampling.LANCZOS)
    buf=BytesIO();im.convert('RGB').save(buf,format='JPEG',quality=82);buf.seek(0)
    return Image(buf,width=width,height=width*h/w)

cv=[p('INSTRUCTIONAL DESIGN &amp; LEARNING TECHNOLOGY','label'),p('Joshua Karisa Kitsao','title'),p('Designing learning. Enabling performance.','h2'),p('Nairobi, Kenya | Remote collaboration | '+EMAIL,'small'),link('Portfolio: joshua-karisa-portfolio.vercel.app',SITE),link('GitHub: github.com/karisajoshua','https://github.com/karisajoshua'),Spacer(1,10),p('Professional profile','h2'),p('A multidisciplinary learning and technology professional with a background in software engineering, digital product development, technical documentation and team training. I turn complex systems and processes into clear resources and practical digital learning experiences.'),p('Relevant experience','h2'),p('Texcortech Systems | Software &amp; Ecommerce Consultant','label'),p('2014 - Present','small'),bullet('Develop and maintain digital platforms, responsive interfaces and operational workflows for client projects.'),bullet('Translate platform functionality into usable documentation, walkthroughs and learning resources.'),bullet('Deliver integrations, automation, testing and technical support across digital products.'),p('Selected learning and technology work','h2'),p('Barakaz | Platform development, documentation &amp; team training','label'),p('2026','small'),bullet('Developed a multi-vendor marketplace and prepared technical documentation and operational guidance.'),bullet('Prepared learning resources and trained the Canadian operations team responsible for the platform.'),bullet('Public evidence includes the documentation hub, Vendor Academy and task-based product-listing tutorial.'),p('Shazmeen Bank | Learning-platform development','label'),bullet('Structured courses, modules, lessons and lesson resources in a digital learning environment.'),bullet('Developed learner navigation, video integration, resource access and a curriculum administration interface.'),PageBreak(),p('Complementary experience','h1'),p('One Map Africa | Marketing &amp; Technology Leadership','label'),p('2024 - Present','small'),bullet('Support digital presence, marketing coordination, technology planning and platform improvements.'),p('Alladin | Magento Development &amp; Administration Support','label'),p('2022','small'),bullet('Assisted with the development and partial management of a Magento ecommerce website, including administration workflows.'),p('Capabilities','h2'),p('Learning needs analysis; learning objectives; curriculum architecture; technical documentation; task-based instruction; learning experience design; multimedia integration; digital platform development; quality assurance; remote collaboration.'),p('Tools &amp; technologies','h2'),p('Articulate Storyline 360, Camtasia, SCORM and xAPI concepts, custom learning platforms, Figma, Canva, React, TypeScript, JavaScript, HTML/CSS, GitHub, Supabase, PostgreSQL, Python, SQL, ChatGPT, Claude and n8n.'),p('Education &amp; professional development','h2'),p('<b>Bachelor of Business Administration</b> - University of the People | In progress'),p('<b>Digital Marketing (AI Enhanced)</b> - Generation Kenya | 2026'),p('<b>AWS re/Start</b> - Graduate | 2025'),p('<b>Generative AI</b> - Udemy | 2025'),p('<b>Certificate in Business Management</b> - European Business University Luxembourg | 2022'),p('Portfolio demonstrations','h2'),p('Original software-practice and curriculum samples are available on the portfolio. They are identified separately from client delivery. The SSTC digital-skills programme is in development.'),link('Explore the interactive work',SITE+'/#work'),Spacer(1,18),p('Contact','h2'),link(EMAIL,'mailto:'+EMAIL)]
save('Joshua_Karisa_CV.pdf','Curriculum vitae',cv)

portfolio=[p('SELECTED WORK / LEARNING DESIGN','label'),Spacer(1,42),p('Designing learning.<br/>Enabling performance.','title'),Spacer(1,16),p('Joshua Karisa','h1'),p('Instructional Designer &amp; Learning Technology Specialist'),p('I connect learning design with an engineering mindset to make complex knowledge practical and usable.'),Spacer(1,34),p('Inside this portfolio','h2'),p('01 / Barakaz - role-based documentation and team knowledge transfer'),p('02 / Shazmeen Bank - course architecture and learning technology'),p('03 / Software practice - an original Watch-Try-Test demonstration'),p('04 / SSTC - digital-skills curriculum development preview'),Spacer(1,35),link('Open the interactive portfolio',SITE),link(EMAIL,'mailto:'+EMAIL),PageBreak(),p('01 / CLIENT PROJECT','label'),p('Barakaz','title'),p('Making complex systems feel simple.','h2'),p('My role: platform development, technical documentation, learning resources and Canadian operations team training.'),screenshot('barakaz-documentation.webp'),Spacer(1,12),p('The learning challenge','h2'),p('Different marketplace roles need different starting points. The documentation hub separates customer help, Vendor Academy, developer references and operational guidance.'),p('The design decision','h2'),p('Teach a task with prerequisites, a practical sequence and quality checks. Keep reference material available where people need it.'),link('Inspect the public documentation hub','https://barakaz-docs.vercel.app/'),link('Read the product-listing tutorial','https://barakaz-docs.vercel.app/vendors/product-listing-tutorial'),p('Evidence note: public documentation and a user-confirmed training contribution. Measured learning-impact figures are not claimed.','small'),PageBreak(),p('02 / CLIENT PROJECT','label'),p('Shazmeen Bank','title'),p('A clearer path through digital learning.','h2'),p('My role: course architecture, learning experience design and platform development.'),screenshot('shazmeen-courses.webp'),Spacer(1,12),p('The learning challenge','h2'),p('Connect courses, modules, lessons and supporting resources so learners can follow the content and administrators can manage it.'),p('The design decision','h2'),p('Place the curriculum beside the selected lesson and connect resources to their lesson. The public source includes video support, completion controls and curriculum administration.'),link('Explore the case study and source evidence',SITE+'/work/shazmeen'),p('Evidence note: the image shows the public catalogue. Source-reviewed implementation is distinct from a signed-in production test and measured learner outcomes.','small'),PageBreak(),p('03 / ORIGINAL PORTFOLIO DEMONSTRATION','label'),p('From watching<br/>to doing.','title'),p('A small software workflow, taught three ways.'),Spacer(1,18),p('Watch','h2'),p('Observe the worked example. The demonstration explains how to categorise, prioritise and assign a fictional service request.'),p('Try','h2'),p('Complete one decision at a time with guidance. Feedback connects the selected field to the task.'),p('Test','h2'),p('Complete the same task independently. A task check reviews all three decisions and offers a chance to revise.'),Spacer(1,20),p('What the sample makes inspectable','h2'),bullet('Alignment between the task and the assessment'),bullet('Guidance that fades as the learner gains independence'),bullet('Immediate feedback, keyboard controls and restart'),Spacer(1,20),link('Try the live software practice',SITE+'/work/zest'),p('This is an original browser interaction using fictional data. It is not Zest system footage, proof of delivered employee training, or an Articulate Storyline export.','small'),PageBreak(),p('04 / PROGRAMME IN DEVELOPMENT','label'),p('SSTC digital skills','title'),p('A development preview. A practical direction.','h2'),p('The digital-skills programme and course material are in development. This illustrative sequence connects outcomes, practical work and evidence of learning.'),p('01 / Plan a digital project','h2'),p('Learners turn a fictional small-business brief into a clear goal, audience and deliverable.'),p('02 / Create purposeful content','h2'),p('Learners draft a social post and supporting visual, using AI as an assistant where useful and explaining their design choices.'),p('03 / Review and present the work','h2'),p('Learners check accuracy, readability, accessibility and permissions, then revise and present their work.'),Spacer(1,18),p('Assessment direction','h2'),p('Review the finished asset against the brief and ask the learner to explain a revision. The sequence is a proposed development example, not a final syllabus or record of training delivered.'),link('Explore the interactive curriculum preview',SITE+'/work/sstc'),link('Download the curriculum sample',SITE+'/downloads/Digital_Skills_Curriculum_Sample.pdf'),PageBreak(),p('LET\'S CONNECT','label'),Spacer(1,45),p('Good learning starts<br/>with a conversation.','title'),Spacer(1,22),p('Joshua Karisa','h1'),p('Nairobi, Kenya | Working with remote teams'),link(EMAIL,'mailto:'+EMAIL),link('View the portfolio',SITE),link('View technical work on GitHub','https://github.com/karisajoshua'),Spacer(1,36),p('A structured approach','h2'),p('Analyse the need. Design meaningful practice. Develop clear resources. Support delivery. Evaluate and improve.'),p('The principle behind the work','h2'),p('Learning should change what people can do.'),Spacer(1,25),p('Client projects, source-reviewed implementation and original demonstrations are identified separately throughout this portfolio.','small')]
save('Joshua_Karisa_Portfolio.pdf','Selected learning-design work',portfolio)

sample=[p('SSTC / DIGITAL SKILLS / DEVELOPMENT SAMPLE','label'),p('From a brief<br/>to a digital asset.','title'),p('Illustrative curriculum sequence','h2'),p('Status: programme and materials in development. This sample proposes a practical learning sequence; it is not an approved final syllabus or evidence of delivered training.'),p('Intended learning result','h2'),p('Given a fictional small-business brief, create, review and present a digital asset that meets the brief, and explain a revision.'),p('01 / Plan a digital project','h2'),p('<b>Activity:</b> Write a one-page brief with an audience, goal and deliverable.'),p('<b>Evidence:</b> A brief another learner can use to explain what success looks like.'),p('02 / Create purposeful content','h2'),p('<b>Activity:</b> Draft a social post and supporting visual. AI can assist drafting; the learner reviews the output.'),p('<b>Evidence:</b> A draft asset and a short explanation of design choices.'),p('03 / Review and present the work','h2'),p('<b>Activity:</b> Check accuracy, readability, accessibility and permissions. Revise the asset.'),p('<b>Evidence:</b> Revised work and a brief before-and-after reflection.'),p('Assessment checklist','h2'),bullet('The work answers the brief and has a clear intended action.'),bullet('The message is accurate and appropriate for the audience.'),bullet('The visual is readable and includes relevant accessibility checks.'),bullet('Images and other assets have suitable usage permissions.'),bullet('The learner explains a meaningful revision.'),link('Explore the development preview',SITE+'/work/sstc')]
save('Digital_Skills_Curriculum_Sample.pdf','Curriculum development sample',sample)

# A precise typographic sharing card, using the same brand palette.
im=PILImage.new('RGB',(1200,630),'#F8F5EF');d=ImageDraw.Draw(im)
small=ImageFont.truetype(str(CACHE/'Body.ttf'),18);label=ImageFont.truetype(str(CACHE/'BodyBold.ttf'),17);head=ImageFont.truetype(str(CACHE/'Heading.ttf'),74)
d.text((64,55),'Joshua Karisa',font=label,fill='#09242D');d.line((64,110,1136,110),fill='#D7DED6',width=2)
d.text((64,160),'INSTRUCTIONAL DESIGN & LEARNING TECHNOLOGY',font=label,fill='#216557')
d.text((61,225),'Designing learning.',font=head,fill='#09242D');d.text((61,322),'Enabling performance.',font=head,fill='#216557')
d.line((64,535,84,535),fill='#E76B19',width=3);d.text((101,521),'Clarity in design. Purpose in every interaction.',font=small,fill='#586B69')
im.save(ROOT/'public/social-preview.png',optimize=True)
print('Generated:')
for path in OUT.glob('*.pdf'):print(path.name,path.stat().st_size)
