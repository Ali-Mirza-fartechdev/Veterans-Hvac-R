import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Shell } from './App'
import { TransitionProvider } from './lib/Transition'
import SmoothScroll from './lib/SmoothScroll'
import { seoFor, routes } from './seo'

export { seoFor, routes }
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <SmoothScroll>
        <TransitionProvider>
          <Shell />
        </TransitionProvider>
      </SmoothScroll>
    </StaticRouter>
  )
}
