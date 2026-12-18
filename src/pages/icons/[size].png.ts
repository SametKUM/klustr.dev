import type { APIRoute } from 'astro'
import sharp from 'sharp'

export function getStaticPaths() {
  return [32, 84, 180].map((size) => ({ params: { size: String(size) }, props: { size } }))
}

export const GET: APIRoute = async ({ props }) => {
  const png = await sharp('public/appicon.png').resize(props.size).png().toBuffer()
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
