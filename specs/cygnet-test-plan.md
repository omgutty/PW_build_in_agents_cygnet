# Cygnet.One Website Test Plan

## Application Overview

Cygnet.one is a global technology solutions provider offering tax transformation, finance transformation, and digital engineering services. The website serves as the main entry point for customers to learn about products, explore services, access resources, and submit inquiries through a contact form.

## Test Scenarios

### 1. Navigation and Menu Operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify primary navigation menu items are accessible

**File:** `tests/navigation/menu-accessibility.spec.ts`

**Steps:**
  1. Load the Cygnet.one homepage
    - expect: Page should load successfully
    - expect: Primary navigation menu should be visible with 6 menu items: About, Products, Solutions, Services, Partners, Resources
  2. Click on the 'About' menu item
    - expect: About dropdown menu should expand
    - expect: Menu should display links: Overview, We are Cygnet, Careers, CSR, In the News, Contact Us
  3. Click on the 'Products' menu item
    - expect: Products dropdown menu should expand
    - expect: Menu should display various product categories and specific products like Cygnet Tax, e-Invoicing, Direct Taxation, etc.
  4. Click on the 'Solutions' menu item
    - expect: Solutions dropdown menu should expand
  5. Click on the 'Services' menu item
    - expect: Services dropdown menu should expand
    - expect: Menu should display service options like Data Analytics & AI, Data Engineering, etc.
  6. Click on the 'Partners' menu item
    - expect: Partners dropdown menu should expand
  7. Click on the 'Resources' menu item
    - expect: Resources dropdown menu should expand
    - expect: Menu should display blogs, case studies, eBooks, events, and webinars

#### 1.2. Verify top navigation links work correctly

**File:** `tests/navigation/top-links.spec.ts`

**Steps:**
  1. Verify the Cygnet.One logo link is visible in the header
    - expect: Logo should be clickable and navigable
  2. Verify 'Cygnet IRP' external link in top banner
    - expect: Link should be visible and point to https://www.cygnetirp.in/
  3. Verify 'Glib.ai' external link in top banner
    - expect: Link should be visible and point to https://glib.ai/
  4. Verify 'IFSCA' external link in top banner
    - expect: Link should be visible and point to https://www.cygnetifsc.com/
  5. Verify the 'Get Started' button is visible
    - expect: Button should be visible and clickable
    - expect: Button should scroll to contact form section when clicked

#### 1.3. Verify region selector dropdown functionality

**File:** `tests/navigation/region-selector.spec.ts`

**Steps:**
  1. Load the Cygnet.one homepage
    - expect: Region selector dropdown should be visible in the top banner
  2. Click on the region selector dropdown
    - expect: Dropdown should open
    - expect: Should display options: Global, APAC (selected by default), Middle East, UK/EU, Africa, North America
  3. Select 'Global' from the region dropdown
    - expect: Option should be selectable
    - expect: 'Global' option should become selected
  4. Select 'Middle East' from the region dropdown
    - expect: 'Middle East' option should become selected
  5. Select 'UK/EU' from the region dropdown
    - expect: 'UK/EU' option should become selected
  6. Verify default region is APAC
    - expect: On page reload, APAC should be the selected option

### 2. Contact Form Operations

**Seed:** `tests/seed.spec.ts`

#### 2.1. Verify contact form fields are present and visible

**File:** `tests/contact-form/form-fields.spec.ts`

**Steps:**
  1. Navigate to the contact form section (click 'Get Started' button)
    - expect: Page should scroll to contact form section
    - expect: Contact form should be visible with heading 'Let's level up your Business Together!'
  2. Verify all required form fields are present
    - expect: Name field (marked as required with *) should be visible
    - expect: Email field (marked as required with *) should be visible
    - expect: Company Name field (marked as required with *) should be visible
    - expect: Phone Number field should be visible
    - expect: Country dropdown (marked as required with *) should be visible
    - expect: Offerings dropdown (marked as required with *) should be visible
    - expect: Message field (marked as required with *) should be visible
  3. Verify form checkboxes are present
    - expect: Terms & Conditions and Privacy Policy checkbox should be visible
    - expect: Product updates and promotional messages checkbox should be visible
  4. Verify Submit button is visible
    - expect: Submit button should be visible and clickable

#### 2.2. Test contact form with valid data

**File:** `tests/contact-form/valid-submission.spec.ts`

**Steps:**
  1. Navigate to contact form section
    - expect: Contact form should be visible
  2. Fill Name field with 'John Doe'
    - expect: Text should be entered in the Name field
  3. Fill Email field with 'john@example.com'
    - expect: Email text should be entered in the Email field
  4. Fill Company Name field with 'Acme Corporation'
    - expect: Company name should be entered in the Company Name field
  5. Fill Phone Number field with '+1-555-123-4567'
    - expect: Phone number should be entered in the Phone Number field
  6. Select 'India' from Country dropdown
    - expect: 'India' should be selected in the Country dropdown
  7. Select 'Tax Transformation' from Offerings dropdown
    - expect: 'Tax Transformation' should be selected
    - expect: Available offerings should include: IT Services, Tax Transformation, Finance Transformation, Careers
  8. Fill Message field with 'We are interested in your tax transformation services'
    - expect: Message text should be entered in the Message field
  9. Check both checkboxes for Terms & Conditions and product updates
    - expect: Both checkboxes should be checked
  10. Click Submit button
    - expect: Form should be submitted
    - expect: Success message should appear or page should redirect to confirmation page

#### 2.3. Test contact form with missing required fields

**File:** `tests/contact-form/missing-fields.spec.ts`

**Steps:**
  1. Navigate to contact form section
    - expect: Contact form should be visible
  2. Leave Name field empty and try to submit form
    - expect: Form should not submit
    - expect: Error message should appear indicating Name is required
  3. Fill Name field but leave Email empty and try to submit
    - expect: Form should not submit
    - expect: Error message should appear indicating Email is required
  4. Fill Name and Email but leave Company Name empty and try to submit
    - expect: Form should not submit
    - expect: Error message should appear indicating Company Name is required
  5. Fill all required text fields but leave Country as default and try to submit
    - expect: Form should not submit
    - expect: Error message should appear indicating Country is required
  6. Fill all required text fields, select country, but leave Offerings as default and try to submit
    - expect: Form should not submit
    - expect: Error message should appear indicating Offerings is required
  7. Fill all required fields but leave Message empty and try to submit
    - expect: Form should not submit
    - expect: Error message should appear indicating Message is required

#### 2.4. Test contact form with invalid email format

**File:** `tests/contact-form/invalid-email.spec.ts`

**Steps:**
  1. Navigate to contact form section
    - expect: Contact form should be visible
  2. Fill all required fields with valid data
    - expect: All fields should be filled
  3. Enter invalid email format 'notanemail' in Email field
    - expect: Field should accept the input
  4. Try to submit form with invalid email
    - expect: Form should not submit
    - expect: Error message should indicate invalid email format
  5. Enter another invalid format 'test@' in Email field
    - expect: Field should accept the input
  6. Try to submit form
    - expect: Form should not submit
    - expect: Error message should indicate invalid email format

#### 2.5. Test contact form Terms & Conditions requirement

**File:** `tests/contact-form/terms-validation.spec.ts`

**Steps:**
  1. Navigate to contact form section
    - expect: Contact form should be visible
  2. Fill all required form fields with valid data
    - expect: All fields should be filled
  3. Leave Terms & Conditions checkbox unchecked and try to submit
    - expect: Form should not submit
    - expect: Error message should appear indicating Terms & Conditions agreement is required
  4. Check the Terms & Conditions checkbox and try to submit
    - expect: Form should proceed with submission
    - expect: No error about Terms & Conditions should appear

#### 2.6. Test Terms & Conditions and Privacy Policy links

**File:** `tests/contact-form/policy-links.spec.ts`

**Steps:**
  1. Navigate to contact form section
    - expect: Contact form should be visible
  2. Click on 'Terms & Conditions' link
    - expect: Link should be clickable
    - expect: Should navigate to https://www.cygnet.one/terms-conditions/
  3. Go back to contact form and click on 'Privacy Policy' link
    - expect: Link should be clickable
    - expect: Should navigate to https://www.cygnet.one/privacy-policy/

### 3. Page Content and Links

**Seed:** `tests/seed.spec.ts`

#### 3.1. Verify hero section and main content links

**File:** `tests/content/hero-section.spec.ts`

**Steps:**
  1. Load the Cygnet.one homepage
    - expect: Hero section should be visible with heading 'Pave the way for Tax & Finance Transformation'
  2. Verify product links in hero section
    - expect: Links should include: Cygnet Tax, Global e-Invoicing, Cygnet Vendor Post Box, Cygnet Finalyze, Cygnature
  3. Click on 'Cygnet Tax' link in hero section
    - expect: Should navigate to https://www.cygnet.one/products/cygnet-tax/
  4. Go back and click on 'Global e-Invoicing' link
    - expect: Should navigate to https://www.cygnet.one/products/cygnet-tax/e-invoicing/
  5. Go back and click on 'Connect with us' link
    - expect: Should scroll to contact form section

#### 3.2. Verify product showcase sections

**File:** `tests/content/products-showcase.spec.ts`

**Steps:**
  1. Scroll down to 'Know Cygnet Up Close' section
    - expect: Section should display product list: Cygnet Tax, Cygnet Finalyze, Cygnet Vendor Post Box, Cygnature
  2. Verify 'Explore More Products' button is clickable
    - expect: Button should be visible and clickable
  3. Verify certification section is visible
    - expect: Section heading 'Certified & Compliant' should be visible
    - expect: Should display certification badges: CMMI Level 5, SOC2, HITRUST, EU GDPR, DUNS Registered, IOS 27001, IOS 9001

#### 3.3. Verify COSMOS framework section

**File:** `tests/content/cosmos-section.spec.ts`

**Steps:**
  1. Scroll down to COSMOS section
    - expect: Section heading 'Cygnet COSMOS: Explore the Universe of Cygnet.One!' should be visible
  2. Verify COSMOS framework pillars are displayed
    - expect: Four pillars should be visible: Co-Ideate, Co-Create, Co-Innovate, Co-Evolve
    - expect: Each pillar should have descriptive text
  3. Click 'Learn More' link in COSMOS section
    - expect: Should navigate to https://www.cygnet.one/overview/#cosmos

#### 3.4. Verify partnerships section

**File:** `tests/content/partnerships.spec.ts`

**Steps:**
  1. Scroll down to 'Our Partnerships & Success Stories' section
    - expect: Section should be visible with description about partnerships
  2. Verify partnership logos are displayed
    - expect: Multiple partnership logo images should be displayed
  3. Click 'Become a Partner' button
    - expect: Should navigate to https://www.cygnet.one/partner-program/

#### 3.5. Verify resources section

**File:** `tests/content/resources-section.spec.ts`

**Steps:**
  1. Scroll down to 'Access Resources' section
    - expect: Section should display resource types: eBooks, Blogs, Webinars, Case Studies
  2. Verify eBook resource is visible
    - expect: eBook section should display with title and 'Full Story' link
  3. Verify Blog resource is visible
    - expect: Blog section should display with title and 'Full Story' link
  4. Verify Webinar resource is visible
    - expect: Webinar section should display with title and 'Full Story' link
  5. Click 'View All' link for eBooks
    - expect: Should navigate to https://www.cygnet.one/ebooks/

#### 3.6. Verify footer content and links

**File:** `tests/content/footer.spec.ts`

**Steps:**
  1. Scroll to footer
    - expect: Footer should be visible with company information and logo
  2. Verify footer contact information
    - expect: Email link 'enquiry@cygnet.one' should be visible
    - expect: Phone link '+91-63589-76018' should be visible
  3. Click email link in footer
    - expect: Should open email client with mailto:enquiry@cygnet.one
  4. Click phone link in footer
    - expect: Should open phone dialer with tel:+91-63589-76018
  5. Verify social media links in footer
    - expect: LinkedIn, Instagram, YouTube, and Email links should be visible
  6. Click LinkedIn link
    - expect: Should navigate to https://www.linkedin.com/company/cygnet-one/
  7. Click 'Download Corporate Deck' link
    - expect: Should download PDF file or navigate to PDF location

### 4. Footer Menu Navigation

**Seed:** `tests/seed.spec.ts`

#### 4.1. Verify footer product links and categories

**File:** `tests/footer/product-navigation.spec.ts`

**Steps:**
  1. Scroll to footer and verify Products section
    - expect: Products section should be visible in footer menu
  2. Verify Tax Transformation category and links
    - expect: Tax Transformation submenu should include: Cygnet Tax, GST Filing Software, e-Invoicing, e-Way Bill Software, Direct Tax Compliance, Managed Services, Vendor Management Software, Invoice Registration Portal
  3. Verify Financial Transformation category
    - expect: Financial Transformation submenu should be visible
  4. Click on 'Cygnet Tax' in footer
    - expect: Should navigate to https://www.cygnet.one/products/cygnet-tax/
  5. Navigate back and click on 'GST Filing Software' in footer
    - expect: Should navigate to https://www.cygnet.one/products/cygnet-tax/gst-compliance/
  6. Navigate back and click on 'e-Invoicing' in footer
    - expect: Should navigate to e-invoicing product page

### 5. Responsive Design and Layout

**Seed:** `tests/seed.spec.ts`

#### 5.1. Verify page layout on desktop viewport

**File:** `tests/responsive/desktop-layout.spec.ts`

**Steps:**
  1. Load page on desktop viewport (1920x1080)
    - expect: Page should load properly
    - expect: All content should be visible without excessive horizontal scrolling
    - expect: Navigation menu should be visible in horizontal layout
  2. Verify header layout is proper
    - expect: Logo should be visible on left
    - expect: Navigation menu should be visible in center
    - expect: Get Started button should be visible on right
  3. Verify hero section spans full width
    - expect: Hero section should display properly with good spacing
  4. Verify sections are properly spaced
    - expect: All sections should have adequate margins and padding

#### 5.2. Verify contact form layout

**File:** `tests/responsive/form-layout.spec.ts`

**Steps:**
  1. Navigate to contact form on desktop
    - expect: Form should be visible with proper layout
  2. Verify form fields are properly aligned
    - expect: Form fields should be aligned in logical columns
    - expect: Labels and input fields should be properly associated
  3. Verify form is centered on page
    - expect: Form should be centered or properly positioned
    - expect: Adequate whitespace should be present

### 6. External Navigation

**Seed:** `tests/seed.spec.ts`

#### 6.1. Verify external product links from navigation

**File:** `tests/external/external-links.spec.ts`

**Steps:**
  1. Click on 'Cygnet IRP' link in top banner
    - expect: Should navigate to https://www.cygnetirp.in/
  2. Go back to homepage and click on 'Glib.ai' link
    - expect: Should navigate to https://glib.ai/
  3. Go back to homepage and click on 'IFSCA' link
    - expect: Should navigate to https://www.cygnetifsc.com/

#### 6.2. Verify links open in correct context

**File:** `tests/external/link-behavior.spec.ts`

**Steps:**
  1. Verify that internal links navigate within the same tab
    - expect: Internal product links should keep user on cygnet.one domain
  2. Verify that external links (if any) have appropriate behavior
    - expect: External links should navigate properly
  3. Verify mailto links work correctly
    - expect: Email links should initiate email client
  4. Verify tel links work correctly
    - expect: Phone links should initiate phone dialer
