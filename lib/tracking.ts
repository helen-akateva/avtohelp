export type TrackingConfig = {
  site: string;
  region: string;
  regionName: string;
};

const DEFAULT_TRACKING: TrackingConfig = {
  site: "avtohelp_kyiv",
  region: "kyiv",
  regionName: "Київ",
};

const CITY_TRACKING: Record<string, TrackingConfig> = {
  obukhiv: { site: "avtohelp_obukhiv", region: "obukhiv", regionName: "Обухів" },
  boryspil: { site: "avtohelp_boryspil", region: "boryspil", regionName: "Бориспіль" },
  bucha: { site: "avtohelp_bucha", region: "bucha", regionName: "Буча" },
  irpin: { site: "avtohelp_irpin", region: "irpin", regionName: "Ірпінь" },
  hostomel: { site: "avtohelp_hostomel", region: "hostomel", regionName: "Гостомель" },
  vyshneve: { site: "avtohelp_vyshneve", region: "vyshneve", regionName: "Вишневе" },
  brovary: { site: "avtohelp_brovary", region: "brovary", regionName: "Бровари" },
  vasylkiv: { site: "avtohelp_vasylkiv", region: "vasylkiv", regionName: "Васильків" },
  yahotyn: { site: "avtohelp_yahotyn", region: "yahotyn", regionName: "Яготин" },
  fastiv: { site: "avtohelp_fastiv", region: "fastiv", regionName: "Фастів" },
  bilohorodka: { site: "avtohelp_bilohorodka", region: "bilohorodka", regionName: "Білогородка" },
  boiarka: { site: "avtohelp_boiarka", region: "boiarka", regionName: "Боярка" },
};

export function getTrackingConfig(pathname: string): TrackingConfig {
  const cityMatch = pathname.match(/^\/oblast\/([^/]+)\/?$/);
  if (cityMatch) {
    const slug = decodeURIComponent(cityMatch[1]);
    return CITY_TRACKING[slug] ?? {
      ...DEFAULT_TRACKING,
      region: slug,
      regionName: `Київська область — ${slug}`,
    };
  }

  const districtMatch = pathname.match(/^\/kyiv\/([^/]+)\/?$/);
  if (districtMatch) {
    const slug = decodeURIComponent(districtMatch[1]);
    return { ...DEFAULT_TRACKING, region: slug, regionName: `Київ — ${slug}` };
  }

  const regionMatch = pathname.match(/^\/ukraine\/([^/]+)\/?$/);
  if (regionMatch) {
    const slug = decodeURIComponent(regionMatch[1]);
    return { ...DEFAULT_TRACKING, region: slug, regionName: `Україна — ${slug}` };
  }

  return DEFAULT_TRACKING;
}
