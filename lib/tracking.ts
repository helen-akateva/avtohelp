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

const REGION_TRACKING: Record<string, TrackingConfig> = {
  "lvivska-oblast":         { site: "avtohelp_lvivska",         region: "lvivska-oblast",         regionName: "Львівська область"         },
  "vinnytska-oblast":       { site: "avtohelp_vinnytska",       region: "vinnytska-oblast",       regionName: "Вінницька область"       },
  "dnipropetrovska-oblast": { site: "avtohelp_dnipropetrovska", region: "dnipropetrovska-oblast", regionName: "Дніпропетровська область" },
  "ivano-frankivska-oblast":{ site: "avtohelp_ivano_frankivska",region: "ivano-frankivska-oblast",regionName: "Івано-Франківська область" },
  "odeska-oblast":          { site: "avtohelp_odeska",          region: "odeska-oblast",          regionName: "Одеська область"          },
  "rivnenska-oblast":       { site: "avtohelp_rivnenska",       region: "rivnenska-oblast",       regionName: "Рівненська область"       },
  "ternopilska-oblast":     { site: "avtohelp_ternopilska",     region: "ternopilska-oblast",     regionName: "Тернопільська область"     },
  "kharkivska-oblast":      { site: "avtohelp_kharkivska",      region: "kharkivska-oblast",      regionName: "Харківська область"      },
  "khmelnytska-oblast":     { site: "avtohelp_khmelnytska",     region: "khmelnytska-oblast",     regionName: "Хмельницька область"     },
  "cherkaska-oblast":       { site: "avtohelp_cherkaska",       region: "cherkaska-oblast",       regionName: "Черкаська область"       },
  "chernihivska-oblast":    { site: "avtohelp_chernihivska",    region: "chernihivska-oblast",    regionName: "Чернігівська область"    },
  "chernivetska-oblast":    { site: "avtohelp_chernivetska",    region: "chernivetska-oblast",    regionName: "Чернівецька область"    },
  "volynska-oblast":        { site: "avtohelp_volynska",        region: "volynska-oblast",        regionName: "Волинська область"        },
  "zhytomyrska-oblast":     { site: "avtohelp_zhytomyrska",     region: "zhytomyrska-oblast",     regionName: "Житомирська область"     },
  "poltavska-oblast":       { site: "avtohelp_poltavska",       region: "poltavska-oblast",       regionName: "Полтавська область"       },
  "kirovohradska-oblast":   { site: "avtohelp_kirovohradska",   region: "kirovohradska-oblast",   regionName: "Кіровоградська область"   },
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
    return REGION_TRACKING[slug] ?? { ...DEFAULT_TRACKING, region: slug, regionName: `Україна — ${slug}` };
  }

  return DEFAULT_TRACKING;
}
