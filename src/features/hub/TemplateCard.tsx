import {
  ArrowUpRight,
  Check,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import altaPreview from '../../assets/showcase/optimized/alta-conversao/hero.webp'
import catalogoPreview from '../../assets/showcase/optimized/catalogo-local/hero.webp'
import cleanPreview from '../../assets/showcase/optimized/clean-institucional/hero.webp'
import techPreview from '../../assets/showcase/optimized/corporativo-tech/hero.webp'
import editorialPreview from '../../assets/showcase/optimized/editorial-sofisticado/hero.webp'
import pulsoPreview from '../../assets/showcase/pulso/Abertura-cartaz digital.webp'
import type { TemplateConfig } from '../../config/templates'
import { buildWhatsAppUrl } from '../../config/whatsapp'

const previewImages: Record<TemplateConfig['slug'], string> = {
  'clean-institucional': cleanPreview,
  'editorial-sofisticado': editorialPreview,
  'alta-conversao': altaPreview,
  'catalogo-local': catalogoPreview,
  'corporativo-tech': techPreview,
  'pulso': pulsoPreview,
}

type TemplateCardProps = {
  template: TemplateConfig
  index: number
  total: number
}

export function TemplateCard({ template, index, total }: TemplateCardProps) {
  return (
    <article className={`hub-template-card hub-template-card--${template.slug}`}>
      <div className="hub-template-visual">
        <img alt="" loading="lazy" src={previewImages[template.slug]} />
        <div className="hub-template-image-overlay" />
        <span className="hub-template-number">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <span className="hub-template-tag"><Sparkles aria-hidden="true" size={13} /> MODELO DEMONSTRATIVO</span>
        <Link
          aria-label={`Ver demonstração do modelo ${template.name}`}
          className="hub-template-preview-link"
          to={`/modelos/${template.slug}`}
        >
          <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>
      <div className="hub-template-content">
        <h3 className="hub-template-title">{template.name}</h3>
        <ul aria-label={`Segmentos do modelo ${template.name}`} className="hub-template-niches">
          {template.niches.map((niche) => (
            <li key={niche}>{niche}</li>
          ))}
        </ul>
        <ul className="hub-template-features">
          {template.features.map((feature) => (
            <li key={feature}>
              <Check aria-hidden="true" size={15} />
              {feature}
            </li>
          ))}
        </ul>
        <div className="hub-template-actions">
          <Link className="hub-template-demo" to={`/modelos/${template.slug}`}>
            Explorar modelo <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
          <a
            aria-label={`Solicitar orçamento para ${template.name} pelo WhatsApp`}
            className="hub-template-quote"
            href={buildWhatsAppUrl(template.name)}
            rel="noreferrer"
            target="_blank"
          >
            Orçamento
          </a>
        </div>
      </div>
    </article>
  )
}
