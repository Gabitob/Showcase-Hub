import type { ComponentType } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { templates, type TemplateSlug } from './config/templates'
import { HubPage } from './features/hub/HubPage'
import { ShowcaseLayout } from './layouts/ShowcaseLayout'
import { AltaConversaoTemplate } from './templates/alta-conversao/AltaConversaoTemplate'
import { CatalogoLocalTemplate } from './templates/catalogo-local/CatalogoLocalTemplate'
import { CleanInstitucionalTemplate } from './templates/clean-institucional/CleanInstitucionalTemplate'
import { CorporativoTechTemplate } from './templates/corporativo-tech/CorporativoTechTemplate'
import { EditorialSofisticadoTemplate } from './templates/editorial-sofisticado/EditorialSofisticadoTemplate'

const templateComponents: Record<TemplateSlug, ComponentType> = {
  'clean-institucional': CleanInstitucionalTemplate,
  'editorial-sofisticado': EditorialSofisticadoTemplate,
  'alta-conversao': AltaConversaoTemplate,
  'catalogo-local': CatalogoLocalTemplate,
  'corporativo-tech': CorporativoTechTemplate,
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
    <BrowserRouter>
      <Routes>
        <Route element={<HubPage />} path="/" />
        <Route element={<ShowcaseRoute />} path="/modelos/:slug" />
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </BrowserRouter>
  )
}

export default App
