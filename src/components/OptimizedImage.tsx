import type { ImgHTMLAttributes } from 'react'
import { getOptimizedImage } from '../data/optimizedImages'

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; thumbnail?: boolean }

function OptimizedImage({ src, thumbnail = false, sizes = '100vw', ...props }: Props) {
  const image = getOptimizedImage(src)
  const useThumbnail = thumbnail && image?.thumbnail
  return (
    <img
      width={image?.width}
      height={image?.height}
      decoding="async"
      {...props}
      src={useThumbnail ? image.thumbnail : image?.src ?? src}
      srcSet={useThumbnail ? undefined : props.srcSet ?? image?.srcSet}
      sizes={useThumbnail ? undefined : sizes}
    />
  )
}

export default OptimizedImage
