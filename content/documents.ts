import type { PageKey, Text } from '@/site/routes'

/** Documents of the makers, on the official website under upload/pdf/. Size, year and language checked in each file on 22 December 2026. */
export type Doc = { file: string; mb: number; name: Text; lang: Text }
export const DOC_BASE = 'https://www.pegazus.ro/upload/pdf/'
export const DOCS: Partial<Record<PageKey, Doc[]>> = {
  tiltTurn: [
    {"file": "DE_MULTI-TREND_2014.pdf", "mb": 25.1, "name": {"hu": "Maco Multi-Trend katalógus, 2014", "ro": "Catalog Maco Multi-Trend, 2014", "en": "Maco Multi-Trend catalogue, 2014"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_MULTI-TREND_HOLZ.pdf", "mb": 8.8, "name": {"hu": "Maco Multi-Trend szerelési segédlet, fa", "ro": "Maco Multi-Trend, manual de montaj, lemn", "en": "Maco Multi-Trend fitting instructions, wood"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_MULTI-TREND_PVC.pdf", "mb": 4.9, "name": {"hu": "Maco Multi-Trend szerelési segédlet, PVC", "ro": "Maco Multi-Trend, manual de montaj, PVC", "en": "Maco Multi-Trend fitting instructions, PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
  ],
  tiltSlide: [
    {"file": "SKB-S_DE_2014.pdf", "mb": 2.5, "name": {"hu": "Maco SKB-S katalógus, 2014", "ro": "Catalog Maco SKB-S, 2014", "en": "Maco SKB-S catalogue, 2014"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "SKB-SE_DE_2014.pdf", "mb": 2.3, "name": {"hu": "Maco SKB-SE katalógus, 2014", "ro": "Catalog Maco SKB-SE, 2014", "en": "Maco SKB-SE catalogue, 2014"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "SKB-Z_DE_2014.pdf", "mb": 3.5, "name": {"hu": "Maco SKB-Z katalógus, 2014", "ro": "Catalog Maco SKB-Z, 2014", "en": "Maco SKB-Z catalogue, 2014"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "PAS_DE_2014.pdf", "mb": 2.1, "name": {"hu": "Maco PAS katalógus, 2014", "ro": "Catalog Maco PAS, 2014", "en": "Maco PAS catalogue, 2014"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Rail-Systems_SKB-S_Multi-Trend_Holz_L12_low.pdf", "mb": 4.0, "name": {"hu": "SKB-S szerelési segédlet, fa", "ro": "SKB-S, manual de montaj, lemn", "en": "SKB-S fitting instructions, wood"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Rail-Systems_SKB-S_Multi-Trend_PVC_low.pdf", "mb": 4.0, "name": {"hu": "SKB-S szerelési segédlet, PVC", "ro": "SKB-S, manual de montaj, PVC", "en": "SKB-S fitting instructions, PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Rail-Systems_SKB-SE_Multi-Trend_Holz_L12_low.pdf", "mb": 4.0, "name": {"hu": "SKB-SE szerelési segédlet, fa", "ro": "SKB-SE, manual de montaj, lemn", "en": "SKB-SE fitting instructions, wood"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Rail-Systems_SKB-SE_Multi-Trend_PVC.pdf", "mb": 4.1, "name": {"hu": "SKB-SE szerelési segédlet, PVC", "ro": "SKB-SE, manual de montaj, PVC", "en": "SKB-SE fitting instructions, PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Rail-Systems_SKB-Z_Holz_L12_low.pdf", "mb": 5.6, "name": {"hu": "SKB-Z szerelési segédlet, fa", "ro": "SKB-Z, manual de montaj, lemn", "en": "SKB-Z fitting instructions, wood"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Rail-Systems_SKB-Z_PVC_low.pdf", "mb": 5.7, "name": {"hu": "SKB-Z szerelési segédlet, PVC", "ro": "SKB-Z, manual de montaj, PVC", "en": "SKB-Z fitting instructions, PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Rail-Systems_PAS.pdf", "mb": 8.2, "name": {"hu": "PAS szerelési segédlet, fa és PVC", "ro": "PAS, manual de montaj, lemn și PVC", "en": "PAS fitting instructions, wood and PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
  ],
  liftSlide: [
    {"file": "HS_DE_2017.pdf", "mb": 11.7, "name": {"hu": "Maco emelő-toló vasazat katalógus, 2017", "ro": "Catalog Maco culisante cu ridicare, 2017", "en": "Maco lift and slide catalogue, 2017"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "HS_SCHEMA_A_68.pdf", "mb": 4.3, "name": {"hu": "Műhelyrajz, 68 mm-es profil, A séma", "ro": "Desen tehnic, profil de 68 mm, schema A", "en": "Workshop drawing, 68 mm profile, scheme A"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "HS_SCHEMA_C_68.pdf", "mb": 4.7, "name": {"hu": "Műhelyrajz, 68 mm-es profil, C séma", "ro": "Desen tehnic, profil de 68 mm, schema C", "en": "Workshop drawing, 68 mm profile, scheme C"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "HS_SCHEMA_DFH_68.pdf", "mb": 2.1, "name": {"hu": "Műhelyrajz, 68 mm-es profil, DFH séma", "ro": "Desen tehnic, profil de 68 mm, schema DFH", "en": "Workshop drawing, 68 mm profile, scheme DFH"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "HS_SCHEMA_EL_68.pdf", "mb": 1.9, "name": {"hu": "Műhelyrajz, 68 mm-es profil, EL séma", "ro": "Desen tehnic, profil de 68 mm, schema EL", "en": "Workshop drawing, 68 mm profile, scheme EL"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "HS_SCHEMA_A_78.pdf", "mb": 4.3, "name": {"hu": "Műhelyrajz, 78 mm-es profil, A séma", "ro": "Desen tehnic, profil de 78 mm, schema A", "en": "Workshop drawing, 78 mm profile, scheme A"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "HS_SCHEMA_ACGK_92.pdf", "mb": 2.1, "name": {"hu": "Műhelyrajz, 92 mm-es profil, ACGK séma", "ro": "Desen tehnic, profil de 92 mm, schema ACGK", "en": "Workshop drawing, 92 mm profile, scheme ACGK"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
  ],
  entrance: [
    {"file": "PROTECT_DE_2014.pdf", "mb": 19.4, "name": {"hu": "Maco Protect ajtózárak katalógus, 2014", "ro": "Catalog Maco Protect, broaște de uși, 2014", "en": "Maco Protect door lock catalogue, 2014"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_G-TS-MODUL_PVC.pdf", "mb": 4.4, "name": {"hu": "Maco G-TS szerelési segédlet, PVC", "ro": "Maco G-TS, manual de montaj, PVC", "en": "Maco G-TS fitting instructions, PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Z-TS-MODUL_HOLZ.pdf", "mb": 10.0, "name": {"hu": "Maco Z-TS szerelési segédlet, fa", "ro": "Maco Z-TS, manual de montaj, lemn", "en": "Maco Z-TS fitting instructions, wood"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Z-TS-MODUL_PVC.pdf", "mb": 6.9, "name": {"hu": "Maco Z-TS szerelési segédlet, PVC", "ro": "Maco Z-TS, manual de montaj, PVC", "en": "Maco Z-TS fitting instructions, PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
    {"file": "DE_MHW_Z-TF_HOLZ.pdf", "mb": 6.7, "name": {"hu": "Maco Z-TF szerelési segédlet, fa", "ro": "Maco Z-TF, manual de montaj, lemn", "en": "Maco Z-TF fitting instructions, wood"}, "lang": {"hu": "német, angol, francia", "ro": "germană, engleză, franceză", "en": "German, English, French"}},
    {"file": "DE_MHW_Z-TF_PVC.pdf", "mb": 9.9, "name": {"hu": "Maco Z-TF szerelési segédlet, PVC", "ro": "Maco Z-TF, manual de montaj, PVC", "en": "Maco Z-TF fitting instructions, PVC"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
  ],
  weatherBars: [
    {"file": "bug_sys_2011-8.pdf", "mb": 4.3, "name": {"hu": "BUG profilkatalógus fa ablakokhoz és ajtókhoz, 2011. augusztus", "ro": "Catalog BUG de profile pentru ferestre și uși din lemn, august 2011", "en": "BUG profile catalogue for wooden windows and doors, August 2011"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
    {"file": "gtr1945k.pdf", "mb": 0.1, "name": {"hu": "GTR 19.45 K, szoknyás vízvető, metszetrajz", "ro": "GTR 19.45 K, lăcrimar pentru toc, desen tehnic", "en": "GTR 19.45 K, weather bar, drawing"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
    {"file": "gtr2244k.pdf", "mb": 0.1, "name": {"hu": "GTR 22.44 K, szoknyás vízvető, metszetrajz", "ro": "GTR 22.44 K, lăcrimar pentru toc, desen tehnic", "en": "GTR 22.44 K, weather bar, drawing"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
    {"file": "rd2244.pdf", "mb": 0.1, "name": {"hu": "RD 22.44, szoknyás vízvető, metszetrajz", "ro": "RD 22.44, lăcrimar pentru toc, desen tehnic", "en": "RD 22.44, weather bar, drawing"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
    {"file": "gtr2546k.pdf", "mb": 0.1, "name": {"hu": "GTR 25.46 K, szoknyás vízvető, metszetrajz", "ro": "GTR 25.46 K, lăcrimar pentru toc, desen tehnic", "en": "GTR 25.46 K, weather bar, drawing"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
    {"file": "trdn2548k.pdf", "mb": 0.1, "name": {"hu": "TRDN 25.48 K, szoknyás vízvető, metszetrajz", "ro": "TRDN 25.48 K, lăcrimar pentru toc, desen tehnic", "en": "TRDN 25.48 K, weather bar, drawing"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
    {"file": "fa21.pdf", "mb": 0.1, "name": {"hu": "FA 21, szárnyvédő, metszetrajz", "ro": "FA 21, lăcrimar pentru cercevea, desen tehnic", "en": "FA 21, sash cover, drawing"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
    {"file": "ap1623.pdf", "mb": 0.1, "name": {"hu": "AP 16.23, AP profil, metszetrajz", "ro": "AP 16.23, profil AP, desen tehnic", "en": "AP 16.23, AP guide, drawing"}, "lang": {"hu": "német, angol", "ro": "germană, engleză", "en": "German, English"}},
  ],
  shutters: [
    {"file": "DE_MACO_RUSTICO_2014.pdf", "mb": 12.0, "name": {"hu": "Maco Rustico zsalugáter vasazat katalógus, 2015", "ro": "Catalog Maco Rustico, feronerie obloane, 2015", "en": "Maco Rustico shutter hardware catalogue, 2015"}, "lang": {"hu": "német", "ro": "germană", "en": "German"}},
  ],
}
