import { useLayoutEffect, type ComponentType } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { templates, type TemplateSlug } from './config/templates'
import { HubPage } from './features/hub/HubPage'
import { ShowcaseLayout } from './layouts/ShowcaseLayout'
import { AltaConversaoTemplate } from './templates/alta-conversao/AltaConversaoTemplate'
import { CatalogoLocalTemplate } from './templates/catalogo-local/CatalogoLocalTemplate'
import { CleanInstitucionalTemplate } from './templates/clean-institucional/CleanInstitucionalTemplate'
import { CorporativoTechTemplate } from './templates/corporativo-tech/CorporativoTechTemplate'
import { EditorialSofisticadoTemplate } from './templates/editorial-sofisticado/EditorialSofisticadoTemplate'
import { PulsoTemplate } from './templates/pulso/PulsoTemplate'

const templateComponents: Record<TemplateSlug, ComponentType> = {
  'clean-institucional': CleanInstitucionalTemplate,
  'editorial-sofisticado': EditorialSofisticadoTemplate,
  'alta-conversao': AltaConversaoTemplate,
  'catalogo-local': CatalogoLocalTemplate,
  'corporativo-tech': CorporativoTechTemplate,
  'pulso': PulsoTemplate,
}

function RouteScrollManager() {
  const location = useLocation()

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  useLayoutEffect(() => {
    const target = location.hash
      ? document.getElementById(location.hash.slice(1))
      : null

    if (target) {
      target.scrollIntoView()
      return
    }

    window.scrollTo(0, 0)
  }, [location.hash, location.key, location.pathname, location.search])

  return null
}

function ShowcaseRoute() {
  const { slug } = useParams()
  const template = templates.find((item) => item.slug === slug)

  if (!template) {
    return <Navigate replace to="/" />
  }

  const Template = templateComponents[template.slug]

  return (
    <ShowcaseLayout template={template}>
      <Template />
    </ShowcaseLayout>
  )
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RouteScrollManager />
      <Routes>
        <Route element={<HubPage />} path="/" />
        <Route element={<ShowcaseRoute />} path="/modelos/:slug" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  )
}

export default App
