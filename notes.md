# Cultre Boat Homepage Content Notes

- **Requested URL:** https://cultreboat.com
- **Final URL:** https://www.cultreboat.com/
- **Page title:** Cultre Boat | Creative Studio for Brand Strategy & Digital Creation
- **Canonical URL:** https://cultreboat.com
- **Language/locale:** English (`en`); Open Graph locale `en_IN`

## Metadata

- **Description:** Everybody loves a good story, and we love to build them. Cultre Boat is a creative studio specialising in brand strategy, PR, social media and digital creation.
- **Application/site name:** Cultre Boat
- **Robots:** index, follow
- The same title and description are also used in the page's social-sharing metadata.

## Page structure and text

1. **Intro/loading layer**
   - Logo link to `/`
   - Image alt text: “First icon”, “Second icon”, “Last icon”
2. **Interactive home navigation**
   - Instruction: “Scroll and Select”
   - Main choices:
     - “DESIGN”
     - “PR”
     - “SOCIAL”
   - The page implements these choices as interactive navigation rather than semantic heading elements.
3. **Additional navigation**
   - “About”
   - “Contact”
4. **Social links**
   - “Facebook”
   - “Instagram”
   - “LinkedIn”

## Headings

The homepage HTML contains no semantic `h1`–`h6` headings. “DESIGN”, “PR”, and “SOCIAL” are interactive menu labels; “Scroll and Select” is instructional text.

## Links

| Link text | Destination |
|---|---|
| Logo (intro layer) | https://www.cultreboat.com/ |
| DESIGN | https://cultreboat.com/design |
| PR | https://cultreboat.com/PR |
| SOCIAL | https://cultreboat.com/social-scroll |
| About | https://cultreboat.com/about-us |
| Contact | https://cultreboat.com/contact |
| Facebook | https://www.facebook.com/profile.php?id=100016109957685 |
| Instagram | https://www.instagram.com/cultreboat/ |
| LinkedIn | https://www.linkedin.com/company/cultre-boat/posts/?feedView=all |
| Logo (navigation) | https://www.cultreboat.com/ |

*These notes cover the requested homepage, not the content of the linked pages.*

## Contact page

- **Requested URL:** https://cultreboat.com/contact
- **Final URL:** https://www.cultreboat.com/contact
- **Page title:** Contact | Cultre Boat
- **Description:** Tell us about your project and find out how Cultre Boat can help your business grow.
- **Visible introductory text:** “Tell us about your project and find out how we can help your business grow”

### Page structure and text

- Contact form and office information.
- **Heading (H2):** “Tell us about your project and find out how we can help your business grow”
- **Heading (H3):** “Our Office”
- **Office location shown:** Delhi, India
- **Button:** “Submit”
- The intro, office heading, and location appear more than once in the HTML, likely for responsive layouts.

### Email, phone, and address

- **Email address:** No actual email address is displayed on this page.
- **Phone number:** No actual phone number is displayed on this page.
- **Address/location:** Delhi, India. No street address or more specific address is provided.
- `you@example.com` and `+91 98765 43210` are form placeholders, not published contact details.

### Form fields

| Label | Field name | Type | Placeholder | Required |
|---|---|---|---|---|
| NAME | `name` | text | Your full name | Yes |
| EMAIL ID | `email` | email | you@example.com | Yes |
| CONTACT NUMBER | `contactNumber` | tel | +91 98765 43210 | Yes |
| DESCRIBE YOUR PROJECT | `projectDescription` | textarea | Tell us about your brand, what you need. | Yes |

- Name field maximum length: 60 characters.
- Email field maximum length: 254 characters.
- Project description maximum length: 5,000 characters; textarea has 6 rows.
- There is also a hidden “Website” text field (`name="website"`) with autocomplete disabled, apparently a honeypot field.

### Contact page headings

- H2: “Tell us about your project and find out how we can help your business grow”
- H3: “Our Office”
