import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'

const serviceOptions = [
  { id: 'brand-design', label: 'Brand Design' },
  { id: 'pr-media', label: 'PR & Media' },
  { id: 'social-content', label: 'Social Content' },
  { id: 'full-campaign', label: 'Full Campaign' },
]

const budgetOptions = [
  { value: 'under-1-lakh', label: 'Under ₹1 lakh' },
  { value: '1-to-3-lakh', label: '₹1–3 lakh' },
  { value: '3-to-7-lakh', label: '₹3–7 lakh' },
  { value: 'over-7-lakh', label: '₹7 lakh+' },
  { value: 'discuss', label: 'Let’s discuss' },
]

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/cultreboat/',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/cultre-boat/posts/?feedView=all',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=100016109957685',
  },
]

function validateInquiry(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const story = values.story.trim()

  if (!name) {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Please enter at least 2 characters.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address, such as name@example.com.'
  }

  if (values.services.length === 0) {
    errors.services = 'Choose at least one service.'
  }

  if (!values.budget) {
    errors.budget = 'Choose a budget range or select “Let’s discuss”.'
  }

  if (!story) {
    errors.story = 'Tell us a little about your project.'
  } else if (story.length < 10) {
    errors.story = 'Please add at least 10 characters about your project.'
  }

  return errors
}

function FieldError({ id, children }) {
  if (!children) return null

  return (
    <p className="mt-2 text-sm leading-5 text-[#a13c2b]" id={id} role="alert">
      {children}
    </p>
  )
}

function Contact() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    services: [],
    budget: '',
    story: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      const nextErrors = { ...current }
      delete nextErrors[name]
      return nextErrors
    })
    setSubmitted(false)
  }

  function toggleService(service) {
    setValues((current) => ({
      ...current,
      services: current.services.includes(service)
        ? current.services.filter((item) => item !== service)
        : [...current.services, service],
    }))
    setErrors((current) => {
      const nextErrors = { ...current }
      delete nextErrors.services
      return nextErrors
    })
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateInquiry(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      const firstInvalidField = Object.keys(nextErrors)[0]
      const fieldId =
        firstInvalidField === 'services'
          ? 'service-brand-design'
          : firstInvalidField === 'story'
            ? 'project-story'
            : firstInvalidField
      requestAnimationFrame(() => document.getElementById(fieldId)?.focus())
      return
    }

    setSubmitted(true)
  }

  const selectedServices = serviceOptions
    .filter((service) => values.services.includes(service.id))
    .map((service) => service.label)
  const selectedBudget = budgetOptions.find(
    (option) => option.value === values.budget,
  )?.label

  return (
    <main className="bg-[#F7F4EE]">
      <section className="contact-editorial-grid mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-6 pb-20 pt-28 lg:grid-cols-12">
        <aside
          aria-labelledby="contact-title"
          className="contact-editorial-left flex h-full flex-col justify-between rounded-3xl bg-[#EFECE6] p-8 md:p-10 lg:col-span-5"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D96B43]">
              Creative studio · Delhi, India
            </p>
            <h1
              className="mt-8 font-serif text-[clamp(2.4rem,7vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-[#1E3A4C] md:text-6xl"
              id="contact-title"
            >
              Let&apos;s make
              <br />
              something
              <br />
              <span className="text-[#D96B43]">matter.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-[#52656b]">
              Everybody loves a good story, and we love to build them. Tell
              us a little about yours and let&apos;s find the story in it.
            </p>
            <img
              alt="Creative team sharing ideas around a studio table"
              className="my-6 h-48 w-full rounded-2xl object-cover"
              loading="lazy"
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85"
            />
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#52656b]">
              Find us out there
            </p>
            <nav aria-label="Cultre Boat social links" className="flex flex-wrap gap-3">
              {socialLinks.map(({ name, href }) => (
                <a
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1E3A4C]/20 px-4 py-2 text-sm font-medium text-[#1E3A4C] transition-colors hover:border-[#1E3A4C] hover:bg-[#1E3A4C] hover:text-white"
                  href={href}
                  key={name}
                  rel="noreferrer"
                  target="_blank"
                >
                  {name}
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <section
          aria-labelledby="brief-title"
          className="contact-editorial-right h-full rounded-3xl border border-[#1E3A4C]/10 bg-white p-8 shadow-sm md:p-10 lg:col-span-7"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D96B43]">
            Project brief
          </p>
          <h2
            className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.055em] text-[#1E3A4C] sm:text-5xl"
            id="brief-title"
          >
            Tell us what you&apos;re dreaming up.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#52656b]">
            A few details will help us understand what you need and how we
            might bring it to life.
          </p>

          {submitted ? (
            <div
              aria-live="polite"
              className="mt-8 flex min-h-[420px] flex-col justify-center"
              role="status"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#EFECE6] text-[#1E3A4C]">
                <Check aria-hidden="true" size={24} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D96B43]">
                Brief prepared
              </p>
              <h3 className="mt-3 font-serif text-3xl leading-tight tracking-[-0.04em] text-[#1E3A4C] sm:text-4xl">
                Thanks, {values.name.trim()}.
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#52656b]">
                Your brief is ready to share. Reach the studio through one of
                the social links on this page to get the conversation started.
              </p>
              <dl className="mt-6 grid gap-4 border-y border-[#1E3A4C]/10 py-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.13em] text-[#788585]">
                    Services
                  </dt>
                  <dd className="mt-2 leading-6 text-[#1E3A4C]">
                    {selectedServices.join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.13em] text-[#788585]">
                    Estimated budget
                  </dt>
                  <dd className="mt-2 text-[#1E3A4C]">{selectedBudget}</dd>
                </div>
              </dl>
              <button
                className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#1E3A4C]/20 px-5 py-3 text-sm font-semibold text-[#1E3A4C] transition-colors hover:bg-[#F7F4EE]"
                onClick={() => setSubmitted(false)}
                type="button"
              >
                Edit your brief
              </button>
            </div>
          ) : (
            <form className="mt-8 space-y-6" noValidate onSubmit={handleSubmit}>
              {Object.keys(errors).length > 0 && (
                <p
                  className="rounded-xl border border-[#a13c2b]/20 bg-[#fff4f1] px-4 py-3 text-sm leading-6 text-[#8c3527]"
                  role="alert"
                >
                  Please check the highlighted fields before continuing.
                </p>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    className="block text-xs font-semibold uppercase tracking-[0.13em] text-[#52656b]"
                    htmlFor="name"
                  >
                    Your name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    aria-invalid={Boolean(errors.name)}
                    autoComplete="name"
                    className={`mt-2 min-h-12 w-full rounded-xl border bg-[#F7F4EE] px-4 text-sm text-[#1E3A4C] outline-none transition-colors placeholder:text-[#899393] focus:border-[#D96B43] ${
                      errors.name ? 'border-[#a13c2b]' : 'border-[#1E3A4C]/10'
                    }`}
                    id="name"
                    maxLength={60}
                    minLength={2}
                    name="name"
                    onChange={updateField}
                    placeholder="Your full name"
                    required
                    value={values.name}
                  />
                  <FieldError id="name-error">{errors.name}</FieldError>
                </div>

                <div>
                  <label
                    className="block text-xs font-semibold uppercase tracking-[0.13em] text-[#52656b]"
                    htmlFor="email"
                  >
                    Email address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={Boolean(errors.email)}
                    autoComplete="email"
                    className={`mt-2 min-h-12 w-full rounded-xl border bg-[#F7F4EE] px-4 text-sm text-[#1E3A4C] outline-none transition-colors placeholder:text-[#899393] focus:border-[#D96B43] ${
                      errors.email
                        ? 'border-[#a13c2b]'
                        : 'border-[#1E3A4C]/10'
                    }`}
                    id="email"
                    maxLength={254}
                    name="email"
                    onChange={updateField}
                    placeholder="you@example.com"
                    required
                    type="email"
                    value={values.email}
                  />
                  <FieldError id="email-error">{errors.email}</FieldError>
                </div>
              </div>

              <fieldset
                aria-describedby={
                  errors.services ? 'services-error' : undefined
                }
                aria-invalid={Boolean(errors.services)}
                aria-required="true"
                className="space-y-3"
              >
                <legend className="text-xs font-semibold uppercase tracking-[0.13em] text-[#52656b]">
                  Services you&apos;re interested in{' '}
                  <span aria-hidden="true">*</span>
                </legend>
                <div className="flex flex-wrap gap-3">
                  {serviceOptions.map(({ id, label }) => {
                    const selected = values.services.includes(id)

                    return (
                      <label className="cursor-pointer" key={id}>
                        <input
                          checked={selected}
                          className="peer sr-only"
                          id={`service-${id}`}
                          name="services"
                          onChange={() => toggleService(id)}
                          type="checkbox"
                          value={id}
                        />
                        <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1E3A4C]/15 bg-[#F7F4EE] px-4 py-2.5 text-sm font-medium text-[#52656b] transition-all hover:border-[#D96B43] peer-checked:border-[#1E3A4C] peer-checked:bg-[#1E3A4C] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#D96B43]">
                          {selected && (
                            <Check aria-hidden="true" size={14} />
                          )}
                          {label}
                        </span>
                      </label>
                    )
                  })}
                </div>
                <FieldError id="services-error">{errors.services}</FieldError>
              </fieldset>

              <div>
                <label
                  className="block text-xs font-semibold uppercase tracking-[0.13em] text-[#52656b]"
                  htmlFor="budget"
                >
                  Estimated project budget{' '}
                  <span aria-hidden="true">*</span>
                </label>
                <select
                  aria-describedby={errors.budget ? 'budget-error' : undefined}
                  aria-invalid={Boolean(errors.budget)}
                  className={`mt-2 min-h-12 w-full rounded-xl border bg-[#F7F4EE] px-4 text-sm text-[#1E3A4C] outline-none transition-colors focus:border-[#D96B43] ${
                    errors.budget
                      ? 'border-[#a13c2b]'
                      : 'border-[#1E3A4C]/10'
                  }`}
                  id="budget"
                  name="budget"
                  onChange={updateField}
                  required
                  value={values.budget}
                >
                  <option value="">Choose a range</option>
                  {budgetOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <FieldError id="budget-error">{errors.budget}</FieldError>
              </div>

              <div>
                <label
                  className="block text-xs font-semibold uppercase tracking-[0.13em] text-[#52656b]"
                  htmlFor="project-story"
                >
                  Project brief <span aria-hidden="true">*</span>
                </label>
                <textarea
                  aria-describedby={errors.story ? 'story-error' : undefined}
                  aria-invalid={Boolean(errors.story)}
                  className={`mt-2 min-h-36 w-full resize-y rounded-xl border bg-[#F7F4EE] px-4 py-3 text-sm leading-6 text-[#1E3A4C] outline-none transition-colors placeholder:text-[#899393] focus:border-[#D96B43] ${
                    errors.story
                      ? 'border-[#a13c2b]'
                      : 'border-[#1E3A4C]/10'
                  }`}
                  id="project-story"
                  maxLength={3000}
                  minLength={10}
                  name="story"
                  onChange={updateField}
                  placeholder="What are you building, who is it for, and what would success look like?"
                  required
                  rows={4}
                  value={values.story}
                />
                <div className="mt-2 flex justify-between gap-4">
                  <FieldError id="story-error">{errors.story}</FieldError>
                  <span className="ml-auto shrink-0 text-xs text-[#84908f]">
                    {values.story.length}/3000
                  </span>
                </div>
              </div>

              <button
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#D96B43] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#bd5737]"
                type="submit"
              >
                Send Project Brief
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                  size={16}
                />
              </button>
            </form>
          )}
        </section>
      </section>
    </main>
  )
}

export default Contact
