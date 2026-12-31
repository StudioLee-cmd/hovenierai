"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/3d-tuinontwerp-sketchup-vectorworks-als-verkooptool.jpg": "/images/blog/3d-tuinontwerp-sketchup-vectorworks-als-verkooptool-2.jpg",
    "/images/blog/administratie-hovenier-boekhouding-facturatie.jpg": "/images/blog/administratie-hovenier-boekhouding-facturatie-2.jpg",
    "/images/blog/afspraak-herinneringen-hovenier.jpg": "/images/blog/afspraak-herinneringen-hovenier-2.jpg",
    "/images/blog/ai-chatbot-trainen-hoveniers-data-4-manieren.jpg": "/images/blog/ai-chatbot-trainen-hoveniers-data-4-manieren-2.jpg",
    "/images/blog/ai-search-audit-hoveniers-chatgpt-meting.jpg": "/images/blog/ai-search-audit-hoveniers-chatgpt-meting-2.jpg",
    "/images/blog/ai-telefonist-trainen-hovenier-plantnamen.jpg": "/images/blog/ai-telefonist-trainen-hovenier-plantnamen-2.jpg",
    "/images/blog/beregening-installatie-hovenier-hunter-rain-bird.jpg": "/images/blog/beregening-installatie-hovenier-hunter-rain-bird-2.jpg",
    "/images/blog/borduur-tuinen-engelse-stijl-high-end-niche.jpg": "/images/blog/borduur-tuinen-engelse-stijl-high-end-niche-2.jpg",
    "/images/blog/calculatieprogramma-hovenier-m2-naar-marge.jpg": "/images/blog/calculatieprogramma-hovenier-m2-naar-marge-2.jpg",
    "/images/blog/chatbot-of-faq-pagina-hovenier-welke-vraag-waar.jpg": "/images/blog/chatbot-of-faq-pagina-hovenier-welke-vraag-waar-2.jpg",
    "/images/blog/chatbot-prestaties-meten-hovenier.jpg": "/images/blog/chatbot-prestaties-meten-hovenier-2.jpg",
    "/images/blog/chatbot-tuinfoto-indicatie-hovenier.jpg": "/images/blog/chatbot-tuinfoto-indicatie-hovenier-2.jpg",
    "/images/blog/concurrentieanalyse-hoveniers-6-datapunten.jpg": "/images/blog/concurrentieanalyse-hoveniers-6-datapunten-2.jpg",
    "/images/blog/crm-implementatie-hovenier-5-dagen.jpg": "/images/blog/crm-implementatie-hovenier-5-dagen-2.jpg",
    "/images/blog/digitale-werkbon-hovenier-papier-of-app.jpg": "/images/blog/digitale-werkbon-hovenier-papier-of-app-2.jpg",
    "/images/blog/drone-content-hovenier-meer-tuinklussen-video.jpg": "/images/blog/drone-content-hovenier-meer-tuinklussen-video-2.jpg",
    "/images/blog/duurzame-tuinen-hoveniersdienst.jpg": "/images/blog/duurzame-tuinen-hoveniersdienst-2.jpg",
    "/images/blog/duurzame-tuinen-hovenierservice-aanbieden.jpg": "/images/blog/duurzame-tuinen-hovenierservice-aanbieden-2.jpg",
    "/images/blog/facebook-advertenties-hovenier-klein-budget.jpg": "/images/blog/facebook-advertenties-hovenier-klein-budget-2.jpg",
    "/images/blog/google-ads-vs-seo-hovenier.jpg": "/images/blog/google-ads-vs-seo-hovenier-2.jpg",
    "/images/blog/google-bedrijfsprofiel-diensten-hovenier.jpg": "/images/blog/google-bedrijfsprofiel-diensten-hovenier-2.jpg",
    "/images/blog/google-bedrijfsprofiel-fotos-voor-na-hovenier.jpg": "/images/blog/google-bedrijfsprofiel-fotos-voor-na-hovenier-2.jpg",
    "/images/blog/google-bedrijfsprofiel-hovenier-invullen.jpg": "/images/blog/google-bedrijfsprofiel-hovenier-invullen-2.jpg",
    "/images/blog/google-qa-sectie-hovenier.jpg": "/images/blog/google-qa-sectie-hovenier-2.jpg",
    "/images/blog/greenkeeper-en-golfbaan-onderhoud-b2b-hovenier.jpg": "/images/blog/greenkeeper-en-golfbaan-onderhoud-b2b-hovenier-2.jpg",
    "/images/blog/hekwerk-en-erfafscheiding-aparte-klus-als-hovenier.jpg": "/images/blog/hekwerk-en-erfafscheiding-aparte-klus-als-hovenier-2.jpg",
    "/images/blog/hoe-ai-hoveniers-helpt.jpg": "/images/blog/hoe-ai-hoveniers-helpt-2.jpg",
    "/images/blog/hoe-ai-hoveniers-helpt.png": "/images/blog/hoe-ai-hoveniers-helpt-2.jpg",
    "/images/blog/homepage-rankt-servicepaginas-niet-hovenier.jpg": "/images/blog/homepage-rankt-servicepaginas-niet-hovenier-2.jpg",
    "/images/blog/hovenier-aanvraag-opvolgen-meer-tuinen.jpg": "/images/blog/hovenier-aanvraag-opvolgen-meer-tuinen-2.jpg",
    "/images/blog/hovenier-branding-jaarcontracten-klanten-binden.jpg": "/images/blog/hovenier-branding-jaarcontracten-klanten-binden-2.jpg",
    "/images/blog/hovenier-chatbot-wat-moet-hij-kunnen.jpg": "/images/blog/hovenier-chatbot-wat-moet-hij-kunnen-2.jpg",
    "/images/blog/hovenier-reviews-google-verzamelen.jpg": "/images/blog/hovenier-reviews-google-verzamelen-2.jpg",
    "/images/blog/hovenier-seizoensplanning-annuleringen.jpg": "/images/blog/hovenier-seizoensplanning-annuleringen-2.jpg",
    "/images/blog/hovenier-snoeiwerk-prijsstrategie-marge-2026.jpg": "/images/blog/hovenier-snoeiwerk-prijsstrategie-marge-2026-2.jpg",
    "/images/blog/hovenier-software-planning-offertes-crm-een-systeem.jpg": "/images/blog/hovenier-software-planning-offertes-crm-een-systeem-2.jpg",
    "/images/blog/hovenier-specialiseren-5-niches.jpg": "/images/blog/hovenier-specialiseren-5-niches-2.jpg",
    "/images/blog/hovenier-vindbaar-chatgpt-ai-search.jpg": "/images/blog/hovenier-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/hovenier-vindbaar-google-tips.jpg": "/images/blog/hovenier-vindbaar-google-tips-2.jpg",
    "/images/blog/hovenier-wintermaanden-omzet-behouden.jpg": "/images/blog/hovenier-wintermaanden-omzet-behouden-2.jpg",
    "/images/blog/hovenierai-vs-personeel.jpg": "/images/blog/hovenierai-vs-personeel-2.jpg",
    "/images/blog/hovenierai-vs-personeel.png": "/images/blog/hovenierai-vs-personeel-2.jpg",
    "/images/blog/hoveniersaanvragen-kwalificeren-snel-triage.jpg": "/images/blog/hoveniersaanvragen-kwalificeren-snel-triage-2.jpg",
    "/images/blog/hoveniersbedrijf-automatiseren.jpg": "/images/blog/hoveniersbedrijf-automatiseren-2.jpg",
    "/images/blog/hoveniersjaar-plannen-vier-seizoenen.jpg": "/images/blog/hoveniersjaar-plannen-vier-seizoenen-2.jpg",
    "/images/blog/instagram-carousel-hovenier-voor-na-10-slides.jpg": "/images/blog/instagram-carousel-hovenier-voor-na-10-slides-2.jpg",
    "/images/blog/instagram-contentkalender-hovenier.jpg": "/images/blog/instagram-contentkalender-hovenier-2.jpg",
    "/images/blog/instagram-reels-hovenier-formats-die-leads-brengen.jpg": "/images/blog/instagram-reels-hovenier-formats-die-leads-brengen-2.jpg",
    "/images/blog/intake-formulier-hovenier-7-velden.jpg": "/images/blog/intake-formulier-hovenier-7-velden-2.jpg",
    "/images/blog/kap-vergunning-aanvragen-hovenier-sticky-service-klantcommunicatie.jpg": "/images/blog/kap-vergunning-aanvragen-hovenier-sticky-service-klantcommunicatie-2.jpg",
    "/images/blog/klant-komt-niet-opdagen-hovenier-wat-nu.jpg": "/images/blog/klant-komt-niet-opdagen-hovenier-wat-nu-2.jpg",
    "/images/blog/klantkaart-per-tuin-hovenier-stop-excel-chaos.jpg": "/images/blog/klantkaart-per-tuin-hovenier-stop-excel-chaos-2.jpg",
    "/images/blog/klantsegmentatie-hovenier-3-klanttypes-flows.jpg": "/images/blog/klantsegmentatie-hovenier-3-klanttypes-flows-2.jpg",
    "/images/blog/klanttevredenheid-meten-hoveniers-3-methodes.jpg": "/images/blog/klanttevredenheid-meten-hoveniers-3-methodes-2.jpg",
    "/images/blog/lead-opvolging-hovenier-aanvragen-omzetten.jpg": "/images/blog/lead-opvolging-hovenier-aanvragen-omzetten-2.jpg",
    "/images/blog/leads-opvolgen-hovenier-offerte-klus.jpg": "/images/blog/leads-opvolgen-hovenier-offerte-klus-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-hovenier-website.jpg": "/images/blog/live-chat-of-ai-chatbot-hovenier-website-2.jpg",
    "/images/blog/lokale-seo-hovenier-tuinklussen.jpg": "/images/blog/lokale-seo-hovenier-tuinklussen-2.jpg",
    "/images/blog/map-pack-hovenier-meer-dan-reviews.jpg": "/images/blog/map-pack-hovenier-meer-dan-reviews-2.jpg",
    "/images/blog/marketingdoel-hovenier-aanvragen-voorjaar.jpg": "/images/blog/marketingdoel-hovenier-aanvragen-voorjaar-2.jpg",
    "/images/blog/multi-medewerker-crm-hovenier-tuinnotities-synchroon.jpg": "/images/blog/multi-medewerker-crm-hovenier-tuinnotities-synchroon-2.jpg",
    "/images/blog/nazorg-protocol-eerste-30-dagen-na-tuinoplevering.jpg": "/images/blog/nazorg-protocol-eerste-30-dagen-na-tuinoplevering-2.jpg",
    "/images/blog/negatieve-review-hovenier-reageren.jpg": "/images/blog/negatieve-review-hovenier-reageren-2.jpg",
    "/images/blog/nfc-review-kaart-hovenier-google-reviews.jpg": "/images/blog/nfc-review-kaart-hovenier-google-reviews-2.jpg",
    "/images/blog/no-shows-hovenier-tuinafspraak-voorkomen.jpg": "/images/blog/no-shows-hovenier-tuinafspraak-voorkomen-2.jpg",
    "/images/blog/no-shows-voorkomen-hovenier.jpg": "/images/blog/no-shows-voorkomen-hovenier-2.jpg",
    "/images/blog/offerte-template-hovenier-7-vaste-onderdelen.jpg": "/images/blog/offerte-template-hovenier-7-vaste-onderdelen-2.jpg",
    "/images/blog/onderhoudscontract-aanbieden-na-aanleg-mailmoment.jpg": "/images/blog/onderhoudscontract-aanbieden-na-aanleg-mailmoment-2.jpg",
    "/images/blog/onderhoudscontract-cyclus-hovenier-whatsapp-flow.jpg": "/images/blog/onderhoudscontract-cyclus-hovenier-whatsapp-flow-2.jpg",
    "/images/blog/onderhoudscontracten-hovenier-website.jpg": "/images/blog/onderhoudscontracten-hovenier-website-2.jpg",
    "/images/blog/overbooking-hovenier-slim-plannen-volle-werkweek.jpg": "/images/blog/overbooking-hovenier-slim-plannen-volle-werkweek-2.jpg",
    "/images/blog/personal-branding-hovenier-eigenaar-herkenbaar.jpg": "/images/blog/personal-branding-hovenier-eigenaar-herkenbaar-2.jpg",
    "/images/blog/portfolio-hovenier-opbouwen.jpg": "/images/blog/portfolio-hovenier-opbouwen-2.jpg",
    "/images/blog/projectbord-hovenier-meer-buurt-aanvragen.jpg": "/images/blog/projectbord-hovenier-meer-buurt-aanvragen-2.jpg",
    "/images/blog/review-hardware-hovenier-3-locaties-getest.jpg": "/images/blog/review-hardware-hovenier-3-locaties-getest-2.jpg",
    "/images/blog/review-respons-automatiseren-hovenier.jpg": "/images/blog/review-respons-automatiseren-hovenier-2.jpg",
    "/images/blog/review-strategie-hovenier.jpg": "/images/blog/review-strategie-hovenier-2.jpg",
    "/images/blog/review-timing-hovenier-welk-moment-na-de-klus.jpg": "/images/blog/review-timing-hovenier-welk-moment-na-de-klus-2.jpg",
    "/images/blog/reviews-vragen-onderhoud-of-tuinaanleg-hovenier.jpg": "/images/blog/reviews-vragen-onderhoud-of-tuinaanleg-hovenier-2.jpg",
    "/images/blog/robotmaaier-installatie-jaarservice-hovenier.jpg": "/images/blog/robotmaaier-installatie-jaarservice-hovenier-2.jpg",
    "/images/blog/robotmaaier-vervangt-hoveniers.jpg": "/images/blog/robotmaaier-vervangt-hoveniers-2.jpg",
    "/images/blog/routeplanning-hovenier-voorjaarspiek.jpg": "/images/blog/routeplanning-hovenier-voorjaarspiek-2.jpg",
    "/images/blog/samenwerken-als-hovenier-partnerschappen.png": "/images/blog/samenwerken-als-hovenier-partnerschappen-2.png",
    "/images/blog/schema-markup-hovenier-seizoensuren.jpg": "/images/blog/schema-markup-hovenier-seizoensuren-2.jpg",
    "/images/blog/seizoensplanning-hovenier-hele-jaar-werk.jpg": "/images/blog/seizoensplanning-hovenier-hele-jaar-werk-2.jpg",
    "/images/blog/sierbestrating-hardscape-hovenier-specialisme.jpg": "/images/blog/sierbestrating-hardscape-hovenier-specialisme-2.jpg",
    "/images/blog/snoeien-kosten-hovenier-prijzen-tarieven-2026.jpg": "/images/blog/snoeien-kosten-hovenier-prijzen-tarieven-2026-2.jpg",
    "/images/blog/software-groenvoorziener-eisen-bij-groei.jpg": "/images/blog/software-groenvoorziener-eisen-bij-groei-2.jpg",
    "/images/blog/software-overstap-hovenier-parallel-draaien.jpg": "/images/blog/software-overstap-hovenier-parallel-draaien-2.jpg",
    "/images/blog/specialiseren-als-hovenier-niche-kiezen.jpg": "/images/blog/specialiseren-als-hovenier-niche-kiezen-2.jpg",
    "/images/blog/spoedaanvraag-of-standaardvraag-ai-routing-hovenier.jpg": "/images/blog/spoedaanvraag-of-standaardvraag-ai-routing-hovenier-2.jpg",
    "/images/blog/spoedtarief-hovenier-avondtarief-uitleggen.jpg": "/images/blog/spoedtarief-hovenier-avondtarief-uitleggen-2.jpg",
    "/images/blog/stadspaginas-hovenier-ranken-zonder-duplicate-content.jpg": "/images/blog/stadspaginas-hovenier-ranken-zonder-duplicate-content-2.jpg",
    "/images/blog/telefoon-doorschakelen-ai-hovenier-schema.jpg": "/images/blog/telefoon-doorschakelen-ai-hovenier-schema-2.jpg",
    "/images/blog/terugbelverzoeken-bewaken-hovenier.jpg": "/images/blog/terugbelverzoeken-bewaken-hovenier-2.jpg",
    "/images/blog/tiktok-voor-hoveniers.jpg": "/images/blog/tiktok-voor-hoveniers-2.jpg",
    "/images/blog/tuinverlichting-design-installatie-hovenier-upsell-specialisatie.jpg": "/images/blog/tuinverlichting-design-installatie-hovenier-upsell-specialisatie-2.jpg",
    "/images/blog/urenregistratie-hovenier.jpg": "/images/blog/urenregistratie-hovenier-2.jpg",
    "/images/blog/verduurzaming-hovenier-wat-klanten-voor-betalen.jpg": "/images/blog/verduurzaming-hovenier-wat-klanten-voor-betalen-2.jpg",
    "/images/blog/verticale-tuinen-groene-gevels-hovenier-b2b-niche-specialisatie.jpg": "/images/blog/verticale-tuinen-groene-gevels-hovenier-b2b-niche-specialisatie-2.jpg",
    "/images/blog/vijver-aanleg-koivijver-onderhoud-hovenier-specialisme.jpg": "/images/blog/vijver-aanleg-koivijver-onderhoud-hovenier-specialisme-2.jpg",
    "/images/blog/voice-ai-call-center-hybride-hovenier-voorjaarspiek.jpg": "/images/blog/voice-ai-call-center-hybride-hovenier-voorjaarspiek-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-hoveniers.jpg": "/images/blog/voice-ai-vs-voicemail-hoveniers-2.jpg",
    "/images/blog/voorjaarspiek-hovenier-agenda-strategie-maart-april.jpg": "/images/blog/voorjaarspiek-hovenier-agenda-strategie-maart-april-2.jpg",
    "/images/blog/wat-een-hovenier-website-kost-prijsniveaus.jpg": "/images/blog/wat-een-hovenier-website-kost-prijsniveaus-2.jpg",
    "/images/blog/wat-kost-ai-automatisering-hovenier.jpg": "/images/blog/wat-kost-ai-automatisering-hovenier-2.jpg",
    "/images/blog/watermanagement-tuin-regenwater-infiltratie-wadi.jpg": "/images/blog/watermanagement-tuin-regenwater-infiltratie-wadi-2.jpg",
    "/images/blog/website-laten-maken-hovenier-aanleveren.jpg": "/images/blog/website-laten-maken-hovenier-aanleveren-2.jpg",
    "/images/blog/werk-verdelen-hoveniersteam-piek-dispatch.jpg": "/images/blog/werk-verdelen-hoveniersteam-piek-dispatch-2.jpg",
    "/images/blog/werkbon-app-kiezen-hovenier.jpg": "/images/blog/werkbon-app-kiezen-hovenier-2.jpg",
    "/images/blog/werkspot-alternatief-hovenier.jpg": "/images/blog/werkspot-alternatief-hovenier-2.jpg",
    "/images/blog/whatsapp-business-hoveniers-opzet-broadcasts-seizoens-flow.jpg": "/images/blog/whatsapp-business-hoveniers-opzet-broadcasts-seizoens-flow-2.jpg",
    "/images/blog/whatsapp-chatbot-hovenier-avondaanvragen.jpg": "/images/blog/whatsapp-chatbot-hovenier-avondaanvragen-2.jpg",
    "/images/blog/whatsapp-flow-hovenier-aanvraag-tot-review.jpg": "/images/blog/whatsapp-flow-hovenier-aanvraag-tot-review-2.jpg",
    "/images/blog/zelf-digitale-werkbon-maken-hovenier.jpg": "/images/blog/zelf-digitale-werkbon-maken-hovenier-2.jpg",
    "/images/blog/zware-tuinfotos-trage-site-hovenier.jpg": "/images/blog/zware-tuinfotos-trage-site-hovenier-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
