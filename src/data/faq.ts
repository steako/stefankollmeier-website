import type { Lang } from './i18n';

export interface FaqItem {
  question: string;
  answer: string;
}

export function getFaqItems(lang: Lang = 'de'): FaqItem[] {
  if (lang === 'en') {
    return [
      {
        question:
          'How do forum theatre and conversation simulations support leadership and organizational change?',
        answer:
          'Forum theatre and executive conversation simulations act as a social flight simulator: typical tensions, power dynamics, and resistance in change processes are staged realistically so leaders can pause, test new approaches live, and sharpen their judgment without risk (as on the WISAG EXPO stages). Clear separation of theatrical direction and psychologically safe debriefing ensures participants take concrete, actionable insights back into daily leadership.',
      },
      {
        question:
          'In which regions and languages do you offer Applied Improvisation for companies?',
        answer:
          'I work bilingual in German & English for organizations across the DACH region and Europe. My home base is the Rhine-Main area around Frankfurt, Darmstadt, Wiesbaden — on-site workshops, offsites, and conference sessions are delivered wherever your team gathers.',
      },
      {
        question:
          'Are you available to host science symposia, tech conferences, and researcher interviews?',
        answer:
          'Yes — as an industrial engineer trained at TU Darmstadt and an experienced improviser, I host symposia, panels, and interviews at eye level with researchers, executives, and diverse audiences. Recent assignments include moderating the international ME/CFS Symposium (Prof. Akiko Iwasaki), corporate tech events across biotech and engineering, and public science theatre formats.',
      },
    ];
  }

  return [
    {
      question:
        'Wie funktionieren Forumtheater und Gesprächssimulationen für Führungskräfte und Change-Prozesse?',
      answer:
        'Forumtheater und Gesprächssimulationen wirken wie ein sozialer Flugsimulator: Typische Reibungen, Machtdynamiken und Konflikte im Wandel werden realistisch auf die Bühne gebracht, angehalten und live mit neuen Handlungsoptionen erprobt – etwa in meinen Workshops für Führungskräfte auf der WISAG EXPO. Die konsequente Trennung von Schauspiel-Regie und psychologisch sicherem Debriefing sorgt dafür, dass Erkenntnisse direkt und geschützt in den Führungsalltag übertragen werden.',
    },
    {
      question:
        'In welchen Regionen und Sprachen bietest du Applied Improvisation für Unternehmen an?',
      answer:
        'Alle Unternehmensformate biete ich zweisprachig Deutsch & Englisch im gesamten DACH-Raum und europaweit an. Mein Schwerpunkt liegt im Rhein-Main-Gebiet rund um Frankfurt, Darmstadt, Wiesbaden – vor Ort bei Ihnen im Unternehmen, auf Offsites oder auf großen Konferenzbühnen.',
    },
    {
      question:
        'Kann man dich für die Moderation von Wissenschafts-Symposien, Tech-Konferenzen und Fach-Interviews buchen?',
      answer:
        'Ja – als Dipl.-Wirtschaftsingenieur (TU Darmstadt) und erfahrener Impro-Performer moderiere ich Symposien, Panels und Fach-Interviews auf Augenhöhe mit Forschenden, Führungskräften und einem breiten Publikum. Beispiele reichen vom internationalen ME/CFS-Symposium (Prof. Akiko Iwasaki) über Veranstaltungen aus Biotech, Pharma und Ingenieurwesen bis zu öffentlichen Wissenschaftstheater-Abenden.',
    },
  ];
}
