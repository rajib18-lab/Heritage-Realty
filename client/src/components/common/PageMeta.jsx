import { useEffect } from 'react'

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function PageMeta({ title, description, image }) {
  useEffect(() => {
    const pageTitle = `${title} | Heritage Realty`
    document.title = pageTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', pageTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', window.location.href)
    if (image) setMeta('property', 'og:image', image)
  }, [title, description, image])

  return null
}

export default PageMeta
