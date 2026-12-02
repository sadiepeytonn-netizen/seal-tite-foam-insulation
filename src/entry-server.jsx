import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
export { headTags, staticRoutes } from './seo/meta.js'
export { SITE_URL, business, areas } from './data/business.js'
export { services } from './data/services.js'
export { generalFaqs, atticStages, foamTypes } from './data/content.js'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  )
}
