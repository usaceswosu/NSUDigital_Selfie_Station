import emailjs from '@emailjs/browser'

var SERVICE_ID = 'service_pwkcb8a'
var TEMPLATE_ID = 'template_yjd6uar'
var PUBLIC_KEY = 'wdDfL5IX60-nRUriU'

export default function sendEmail(photoUrl) {
  return emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    photo: photoUrl
  }, PUBLIC_KEY)
}
