import type { QuizSource } from "./types";

/**
 * Sources for the ADHD knowledge quizzes. URLs and labels come from Maya's spec.
 * `checked` is the date the content behind the source was read against the
 * statement that cites it. null means it still has to be opened by a person
 * before publishing.
 */
export const ADHD_SOURCES: Record<string, QuizSource> = {
  "cdc-about": {
    label: "CDC, קריטריונים ומידע לילדים",
    url: "https://www.cdc.gov/adhd/about/",
    checked: "2026-12-31",
  },
  "hupfeld-2019": {
    label: "Hupfeld et al., 2019",
    url: "https://pubmed.ncbi.nlm.nih.gov/30267329/",
    checked: "2026-12-31",
  },
  "katusic-2011": {
    label: "Katusic et al., 2011",
    url: "https://pubmed.ncbi.nlm.nih.gov/21200330/",
    checked: "2026-12-31",
  },
  "faraone-2021": {
    label: "Faraone et al., 2021, קונצנזוס בינלאומי",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8328933/",
    checked: "2026-12-31",
  },
  "aap-evaluation": {
    label: "האקדמיה האמריקאית לרפואת ילדים, הערכת ADHD",
    url: "https://www.aap.org/en/patient-care/developmental-behavioral-pediatrics-a-resource-guide-for-general-pediatricians/attention-deficithyperactivity-disorder-resources-for-pediatricians/",
    checked: "2026-12-31",
  },
  "infantes-paniagua-2021": {
    label: "סקירה שיטתית של פעילות גופנית וקשב בתלמידים",
    url: "https://pubmed.ncbi.nlm.nih.gov/34064202/",
    checked: "2026-12-31",
  },
  "wolraich-1995": {
    label: "Wolraich et al., 1995",
    url: "https://pubmed.ncbi.nlm.nih.gov/7474248/",
    checked: "2026-12-31",
  },
  "thorell-2022": {
    label: "סקירה שיטתית של מחקרי אורך במדיה דיגיטלית",
    url: "https://doi.org/10.1007/s00787-022-02130-3",
    checked: "2026-12-31",
  },
  "cdc-behavior": {
    label: "CDC, הדרכת הורים התנהגותית",
    url: "https://www.cdc.gov/adhd/treatment/behavior-therapy.html",
    checked: "2026-12-31",
  },
  "nice-ng87": {
    label: "NICE NG87",
    url: "https://www.nice.org.uk/guidance/ng87/chapter/recommendations",
    checked: null,
  },
  "molina-2023": {
    label: "Molina et al., 2023",
    url: "https://pubmed.ncbi.nlm.nih.gov/37405756/",
    checked: "2026-12-31",
  },
  "humphreys-2013": {
    label: "Humphreys et al., 2013",
    url: "https://pubmed.ncbi.nlm.nih.gov/23754458/",
    checked: "2026-12-31",
  },
  "fda-2023": {
    label: "FDA",
    url: "https://www.fda.gov/drugs/drug-safety-communications/fda-updating-warnings-improve-safe-use-prescription-stimulants-used-treat-adhd-and-other-conditions",
    checked: "2026-12-31",
  },
  "nasem-2024": {
    label: "National Academies, דיון מקצועי על אבחון ADHD במבוגרים",
    url: "https://www.nationalacademies.org/read/27770/chapter/4",
    checked: "2026-12-31",
  },
  "dastamooz-2023": {
    label: "סקירת על בנושא פעילות גופנית, 2023",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10432969/",
    checked: "2026-12-31",
  },
  "ros-2018": {
    label: "Ros & Graziano, 2018",
    url: "https://pubmed.ncbi.nlm.nih.gov/28128989/",
    checked: "2026-12-31",
  },
  "sibley-2022": {
    label: "Sibley et al., 2022",
    url: "https://doi.org/10.1176/appi.ajp.2021.21010032",
    checked: "2026-12-31",
  },
  "doffer-2023": {
    label: "Doffer et al., 2023",
    url: "https://pubmed.ncbi.nlm.nih.gov/37720584/",
    checked: "2026-12-31",
  },
  "graziano-2016": {
    label: "Graziano & Garcia, 2016",
    url: "https://pubmed.ncbi.nlm.nih.gov/27180913/",
    checked: "2026-12-31",
  },
  "aap-2019": {
    label: "AAP, הנחיות קליניות, 2019",
    url: "https://publications.aap.org/pediatrics/article/144/4/e20192528/81590",
    checked: "2026-12-31",
  },
  "cdc-treatment": {
    label: "CDC, טיפול בהפרעת קשב",
    url: "https://www.cdc.gov/adhd/treatment/",
    checked: "2026-12-31",
  },
  "kooij-2019": {
    label: "קונצנזוס אירופי ADHD במבוגרים",
    url: "https://doi.org/10.1016/j.eurpsy.2018.11.001",
    checked: "2026-12-31",
  },
  "willcutt-2012": {
    label: "Willcutt et al., 2012",
    url: "https://pubmed.ncbi.nlm.nih.gov/22612200/",
    checked: "2026-12-31",
  },
  "willcutt-2005": {
    label: "Willcutt et al., 2005",
    url: "https://pubmed.ncbi.nlm.nih.gov/15950006/",
    checked: "2026-12-31",
  },
  "faraone-larsson-2019": {
    label: "Faraone & Larsson, 2019",
    url: "https://www.nature.com/articles/s41380-018-0070-0",
    checked: "2026-12-31",
  },
  "demontis-2023": {
    label: "Demontis et al., 2023",
    url: "https://www.nature.com/articles/s41588-022-01285-8",
    checked: "2026-12-31",
  },
  "dopamine-2024": {
    label: "סקירה ביקורתית על השערת הדופמין, 2024",
    url: "https://pubmed.ncbi.nlm.nih.gov/39619336/",
    checked: "2026-12-31",
  },
  "aan-2016": {
    label: "AAN, 2016",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5135022/",
    checked: "2026-12-31",
  },
  "caye-2020": {
    label: "Caye et al., 2020",
    url: "https://pubmed.ncbi.nlm.nih.gov/31442562/",
    checked: "2026-12-31",
  },
  "polanczyk-2014": {
    label: "Polanczyk et al., 2014",
    url: "https://pubmed.ncbi.nlm.nih.gov/24464188/",
    checked: "2026-12-31",
  },
  "hinshaw-2022": {
    label: "Hinshaw et al., 2022",
    url: "https://doi.org/10.1111/jcpp.13480",
    checked: "2026-12-31",
  },
  "franz-2018": {
    label: "Franz et al., 2018",
    url: "https://pubmed.ncbi.nlm.nih.gov/29255083/",
    checked: "2026-12-31",
  },
  "ljung-2014": {
    label: "Ljung et al., 2014",
    url: "https://pubmed.ncbi.nlm.nih.gov/24964928/",
    checked: "2026-12-31",
  },
  "cdc-clinical": {
    label: "CDC, DSM 5 TR",
    url: "https://www.cdc.gov/adhd/hcp/clinical-care/",
    checked: "2026-12-31",
  },
  "sibley-2018": {
    label: "Sibley et al., 2018",
    url: "https://pubmed.ncbi.nlm.nih.gov/29050505/",
    checked: "2026-12-31",
  },
  "korrel-2017": {
    label: "Korrel et al., 2017",
    url: "https://pubmed.ncbi.nlm.nih.gov/28186338/",
    checked: "2026-12-31",
  },
  "wilson-2024": {
    label: "מטא אנליזה, וכסלר ב ADHD ואוטיזם, 2024",
    url: "https://academic.oup.com/acn/article/39/4/498/7286382",
    checked: "2026-12-31",
  },
  "biederman-2013": {
    label: "Biederman et al., 2013",
    url: "https://pubmed.ncbi.nlm.nih.gov/22985097/",
    checked: "2026-12-31",
  },
  "zhang-2025": {
    label: "Zhang et al., 2025",
    url: "https://www.bmj.com/content/390/bmj-2024-083658",
    checked: "2026-12-31",
  },
  "cohen-2015": {
    label: "Cohen et al., 2015",
    url: "https://pubmed.ncbi.nlm.nih.gov/26299294/",
    checked: "2026-12-31",
  },
  "westwood-2023": {
    label: "Westwood et al., 2023",
    url: "https://pubmed.ncbi.nlm.nih.gov/36977764/",
    checked: "2026-12-31",
  },
  "pelham-2022": {
    label: "Pelham et al., 2022",
    url: "https://pubmed.ncbi.nlm.nih.gov/35604744/",
    checked: "2026-12-31",
  },
  "jangmo-2019": {
    label: "Jangmo et al., 2019",
    url: "https://pubmed.ncbi.nlm.nih.gov/30768391/",
    checked: "2026-12-31",
  },
  "dekkers-2022": {
    label: "Dekkers et al., 2022",
    url: "https://pubmed.ncbi.nlm.nih.gov/34224837/",
    checked: "2026-12-31",
  },
  "faraone-2026": {
    label: "Faraone et al., 2026, עדכון הקונצנזוס",
    url: "https://doi.org/10.1016/j.neubiorev.2026.107083",
    checked: null,
  },
};

/** Framework documents listed in full at the end of the professional results */
export const ADHD_FRAMEWORK_SOURCE_IDS = ["faraone-2021", "faraone-2026", "nice-ng87"];
