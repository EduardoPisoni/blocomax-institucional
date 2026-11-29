import { getImage } from 'astro:assets';
import type { Foto, FotoGaleria } from './site';

/** Larguras geradas para cada foto. O navegador escolhe a menor que serve à tela. */
export const larguras = [480, 800, 1200];

/** Gera as versões redimensionadas das fotos da galeria durante o build. */
export function prepararFotos(fotos: Foto[]): Promise<FotoGaleria[]> {
  return Promise.all(
    fotos.map(async ({ imagem, legenda, alt }) => {
      if (!imagem) return { legenda, alt };
      const otimizada = await getImage({
        src: imagem,
        widths: larguras.filter((largura) => largura <= imagem.width),
        format: 'webp',
      });
      return { src: otimizada.src, srcset: otimizada.srcSet.attribute, legenda, alt };
    }),
  );
}
