# ياسر للنجارة | Yasser Carpentry

موقع ثنائي اللغة لأعمال النجارة والتفصيل حسب المقاس في حي المصيف بالرياض. لكل خدمة صفحة عربية وصفحة إنجليزية تتضمن تفاصيل التنفيذ، صور التصميم ووسيلة طلب تقدير عبر واتساب.

[الموقع على Vercel](https://yasser-carpenter-riyadh.vercel.app/) · [English website](https://yasser-carpenter-riyadh.vercel.app/en)

## Development

Requires Node.js 24 and npm. The application uses Next.js App Router and TypeScript. Service content is maintained in `src/lib/services.ts` and contact details in `src/lib/site.ts`.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

Vercel builds the `main` branch. The canonical origin defaults to the production Vercel domain and can be overridden with `NEXT_PUBLIC_SITE_URL` when a custom domain is configured. The GitHub Pages entry point is retained for existing visitors.

The quote form opens an editable WhatsApp message instead of storing submissions. The genuine wardrobe photo comes from the business’s Google Maps gallery. The other catalogue images came from the prior website and are presented as design references.

## Developed by

[Eng. Eslam Elshikh](https://www.eslam-elshikh.com/) · [GitHub](https://github.com/EslamElshikh-dev)
