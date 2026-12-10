var API_KEY = '6ddd98567c54ec557930bf1928ec222b'

export default function uploadPhoto(photoData) {
  var base64 = photoData.split(',')[1]
  var form = new FormData()
  form.append('key', API_KEY)
  form.append('image', base64)
  form.append('name', 'USACE_Selfie_' + Date.now())

  return fetch('https://api.imgbb.com/1/upload', {
    method: 'POST',
    body: form
  })
    .then(function (response) { return response.json() })
    .then(function (result) {
      if (result.success) {
        return result.data.url
      }
      console.log('Upload error:', result)
      return null
    })
}
