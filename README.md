# StanClips landing page

Run npm ci on a fresh checkout with Node 24 and npm 11. Dependencies are already staged in this working copy. Run npm run dev -- --host 127.0.0.1 --port 5177 for local review. Run npm run lint and npm run build to type-check and generate dist. Serve dist over HTTP.

Edit src/site.ts to change destinations. The customized shadcn-style dialog uses Radix primitives directly. The favicon comes from StanClips assets/branding/icon.png. StanClips is MIT licensed and derives from PeakCut.

Google Fonts and the supplied CloudFront MP4 require internet access. Reduced motion and playback failure use the navy background. Confirm footage rights, contrast and playback before publishing. Set canonical and sharing URLs only after choosing a domain.
