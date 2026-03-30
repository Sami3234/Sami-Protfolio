import { useState } from 'react'
import { FaGithub, FaPhone, FaTiktok, FaWhatsapp } from 'react-icons/fa6'
import { IoSend } from 'react-icons/io5'
import { MdOutlineEmail, MdOutlineLocationOn } from 'react-icons/md'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (typeof window === 'undefined') {
      return
    }

    const subject = encodeURIComponent(formData.subject)
    const body = encodeURIComponent(
      `Hi Sami,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )

    window.location.href = `mailto:kk34samikhan@gmail.com?subject=${subject}&body=${body}`
    setSubmitStatus('success')
  }

  const contactInfo = [
    {
      icon: MdOutlineEmail,
      title: 'Email',
      value: 'kk34samikhan@gmail.com',
      link: 'mailto:kk34samikhan@gmail.com',
    },
    {
      icon: FaPhone,
      title: 'Business and WhatsApp',
      value: '+92 340 5499734',
      link: 'tel:+923405499734',
    },
    {
      icon: MdOutlineLocationOn,
      title: 'Location',
      value: 'Vehari, Punjab, Pakistan',
      link: null,
    },
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Sami3234',
      icon: FaGithub,
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/923405499734',
      icon: FaWhatsapp,
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@m.sami_daha',
      icon: FaTiktok,
    },
  ]

  return (
    <section id="contact" className="section-shell">
      <div className="container-custom">
        <div className="section-heading reveal-in">
          <span className="section-kicker">Contact</span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            Ready for new projects, internships, and freelance work.
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            Reach out for portfolio sites, business websites, Team4Stack work,
            or student projects in a cleaner and faster way.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="surface-card-strong reveal-in flex h-full flex-col justify-between p-6 sm:p-7">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">Quick contact</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
              Email, WhatsApp, or social links, whichever feels easiest for you.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className={`rounded-[24px] border border-black/5 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5 ${
                    info.title === 'Location' ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-50 text-base text-primary-700 dark:bg-primary-950/30 dark:text-primary-300">
                      <info.icon />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      {info.title}
                    </p>
                  </div>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="mt-3 block text-base font-bold text-primary-700 transition hover:text-primary-600 dark:text-primary-300 sm:text-lg"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="mt-3 text-base font-bold sm:text-lg">{info.value}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-[28px] border border-black/5 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-base font-bold sm:text-lg">Follow and connect</h4>
                <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700 dark:bg-primary-950/30 dark:text-primary-300">
                  Owner of Team4Stack
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary"
                  >
                    <social.icon />
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-card reveal-in flex h-full flex-col p-6 sm:p-7">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">Send message</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
              Fill the form and it will open an email draft ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex h-full flex-col space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-white/10 dark:bg-white/5"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-white/10 dark:bg-white/5"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-white/10 dark:bg-white/5"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="min-h-[160px] w-full resize-none rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-[var(--text-primary)] outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 dark:border-white/10 dark:bg-white/5"
                  placeholder="Tell me about your project..."
                />
              </div>

              {submitStatus && (
                <div className="rounded-2xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm font-medium text-primary-700 dark:border-primary-900/50 dark:bg-primary-950/20 dark:text-primary-300">
                  Your email draft has been prepared. If it does not open, use the
                  email address shown on the left.
                </div>
              )}

              <button type="submit" className="button-primary mt-auto w-full">
                <IoSend />
                Open email draft
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
