import { Image } from 'nextra/components'
import { useMDXComponents as getDocsMDXComponents } from 'nextra-theme-docs'
import type { ComponentProps } from 'react'

const docsComponents = getDocsMDXComponents()
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

function MdxImage({ src, alt, className, ...rest }: ComponentProps<'img'>) {
  const resolvedSrc =
    typeof src === 'string' && src.startsWith('/assets/')
      ? `${basePath}${src}`
      : src
  return (
    <Image
      {...(rest as ComponentProps<typeof Image>)}
      src={resolvedSrc as ComponentProps<typeof Image>['src']}
      alt={alt ?? ''}
      className={className ?? 'rounded-xl border border-white/10 shadow-lg my-6'}
    />
  )
}

export function useMDXComponents(components = {}) {
  return {
    ...docsComponents,
    img: MdxImage,
    ...components,
  }
}
