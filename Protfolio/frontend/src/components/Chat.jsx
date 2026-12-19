import { FaWhatsapp } from 'react-icons/fa6'
import { whatsapp } from '../data/contact'

export default function Chat({ className }) {
  return <a className={className} href={whatsapp} target="_blank" rel="noopener noreferrer"
    aria-label="Chat with Sami on WhatsApp"><FaWhatsapp/></a>
}
