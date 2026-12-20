import type { ProjectSource } from "@/types";

export const hecate: ProjectSource = {
  id: "hecate",
  god: {
    id: "hecate",
    greek: "Ἑκάτη",
    en: {
      domain:
        "Goddess of crossroads, gates and keys, who guards the thresholds of the house",
      why: "Every request to my homelab passes one crossroads, and one login holds the keys to what is behind it. It takes the name of the goddess who keeps both.",
    },
    fr: {
      domain:
        "Déesse des carrefours, des portes et des clés, gardienne du seuil de la maison",
      why: "Chaque requête vers mon homelab passe par un carrefour, et une seule connexion détient les clés de ce qui se trouve derrière. Il porte le nom de la déesse qui garde les deux.",
    },
  },
  year: "2026",
  status: "live",
  role: "Solo",
  isFeatured: true,
  category: "infrastructure",
  tags: ["Docker Compose", "Traefik", "Authelia", "Wazuh", "GitHub Actions"],
  techStack: [
    {
      name: "Docker Compose",
      en: {
        reason:
          "Two machines don't need Kubernetes. Each app is one folder with one compose file, and its folder, container and subdomain share the same name, so anything is easy to find and to rebuild.",
      },
      fr: {
        reason:
          "Deux machines n'ont pas besoin de Kubernetes. Chaque application est un dossier avec un fichier compose, et son dossier, son conteneur et son sous-domaine portent le même nom : tout se retrouve et se reconstruit facilement.",
      },
    },
    {
      name: "Traefik",
      en: {
        reason:
          "Routes live as labels beside the app they serve. It also requests and renews the wildcard certificate by itself.",
      },
      fr: {
        reason:
          "Les routes sont des labels, à côté de l'application qu'elles servent. Il demande et renouvelle aussi le certificat wildcard tout seul.",
      },
    },
    {
      name: "Authelia",
      en: {
        reason:
          "Single sign-on for apps that have no good login of their own, and an OpenID Connect provider for those that can use one. Its whole configuration is a file I can review.",
      },
      fr: {
        reason:
          "Authentification unique pour les applications sans bonne page de connexion, et fournisseur OpenID Connect pour celles qui savent s'en servir. Toute sa configuration est un fichier que je peux relire.",
      },
    },
    {
      name: "Wazuh",
      en: {
        reason:
          "An open source SIEM that puts logs, alerts and known vulnerabilities from all my machines in one place, and lets me write my own detection rules.",
      },
      fr: {
        reason:
          "Un SIEM open source qui réunit les journaux, les alertes et les vulnérabilités connues de toutes mes machines, et me laisse écrire mes propres règles de détection.",
      },
    },
    {
      name: "restic",
      en: {
        reason:
          "Backups are encrypted before they leave the machine, and only changed data is sent. One command restores a file or everything.",
      },
      fr: {
        reason:
          "Les sauvegardes sont chiffrées avant de quitter la machine, et seules les données modifiées sont envoyées. Une commande restaure un fichier ou l'ensemble.",
      },
    },
    {
      name: "Renovate",
      en: {
        reason:
          "It pins container images to an exact digest and opens a pull request for each update, so nothing changes version without a diff to read.",
      },
      fr: {
        reason:
          "Il fige les images de conteneurs sur une empreinte exacte et ouvre une pull request pour chaque mise à jour : rien ne change de version sans un diff à lire.",
      },
    },
  ],
  en: {
    name: "Hecate",
    description:
      "My homelab, run like a small production environment: single sign-on, trusted certificates, security monitoring, tested backups, and every change reviewed in Git.",
    longDescription:
      "Hecate is the infrastructure behind my self-hosted services: photos, media, home automation, DNS filtering and app deployments. It runs on two machines. A TrueNAS server does the storage and heavy work, and a Raspberry Pi 5 runs the network and login services, so those stay up when the server restarts. The whole setup is described in one private Git repository.",
    problem:
      "Self-hosted services pile up fast, each with its own login, its own certificate warning and its own forgotten updates.",
    goal: "One way in, one login and one repository, run with the habits I'd want on a production system.",
    content: `### One login, no public entrance

None of the services are reachable from the internet. At home I use them directly, and away from home I connect over a private VPN.

A reverse proxy sits in front of the web apps, and most of them go through single sign-on. Access rules depend on the app and on where the request comes from, up to a second factor for admin tools. I can sign in with a passkey, and apps that support OpenID Connect use the same account. A few apps, such as the ones with their own mobile client, keep their own login.

### Trusted certificates on private services

Browsers only trust certificates from a public authority, and the usual check needs the service to be reachable from outside. I use the DNS-01 challenge instead: the proxy proves it controls the domain by writing a temporary DNS record, then receives a Let's Encrypt wildcard certificate. Every app gets valid HTTPS, renewal is automatic, and nothing has to be opened. The API token behind it can only edit that one domain.

### Security monitoring

Wazuh collects security events from my machines, scans them for known vulnerabilities, and alerts my phone when something serious happens. I wrote decoders and rules for the login service, so repeated failed logins from one address raise one clear alert. I also tuned out false positives, because an alert channel that cries wolf gets ignored.

Two disposable virtual machines serve as a practice lab: I run an attack from one, then check what the other one and the SIEM saw.

### Backups that have been restored

The Raspberry Pi is backed up to the server every day with restic, encrypted before it leaves. ZFS snapshots on the server protect those copies: a compromised client could delete its own backups, but not the snapshots. I tested a full restore and compared it with the live data, since an untested backup is only a hope.

### Changes go through Git

Each push runs a pipeline in GitHub Actions: linting for YAML, shell scripts and workflows, validation of every compose file, and a scan for leaked secrets. Renovate opens the update pull requests each week. It never merges or deploys: I read the release notes, merge, and apply the change on the host myself.

### What I learned

- **Pin, then automate.** Updates became routine once every image had an exact version and every bump had a diff.
- **Plan for the restart.** A setup that works today isn't finished until it comes back by itself after a reboot.
- **Write down why.** The repository records the reason behind each rule, which saved me from repeating mistakes months later.`,
    timeline: "Ongoing",
  },
  fr: {
    name: "Hecate",
    description:
      "Mon homelab, géré comme un petit environnement de production : authentification unique, certificats reconnus, supervision de sécurité, sauvegardes testées et chaque changement relu dans Git.",
    longDescription:
      "Hecate est l'infrastructure derrière mes services auto-hébergés : photos, médias, domotique, filtrage DNS et déploiement d'applications. Elle tourne sur deux machines. Un serveur TrueNAS s'occupe du stockage et des tâches lourdes, et un Raspberry Pi 5 fait tourner le réseau et l'authentification, qui restent ainsi disponibles quand le serveur redémarre. Toute la configuration est décrite dans un seul dépôt Git privé.",
    problem:
      "Les services auto-hébergés s'accumulent vite, chacun avec sa connexion, son avertissement de certificat et ses mises à jour oubliées.",
    goal: "Une seule entrée, une seule connexion et un seul dépôt, gérés avec les habitudes que j'attends d'un système en production.",
    content: `### Une seule connexion, aucune entrée publique

Aucun service n'est accessible depuis internet. À la maison, je les utilise directement ; ailleurs, je passe par un VPN privé.

Un reverse proxy se trouve devant les applications web, et la plupart passent par l'authentification unique. Les règles d'accès dépendent de l'application et de l'origine de la requête, jusqu'à un second facteur pour les outils d'administration. Je peux me connecter avec une passkey, et les applications compatibles OpenID Connect utilisent le même compte. Quelques applications, comme celles qui ont leur propre client mobile, gardent leur propre connexion.

### Des certificats reconnus pour des services privés

Les navigateurs ne font confiance qu'aux certificats d'une autorité publique, et la vérification habituelle exige que le service soit accessible de l'extérieur. J'utilise plutôt le challenge DNS-01 : le proxy prouve qu'il contrôle le domaine en écrivant un enregistrement DNS temporaire, puis reçoit un certificat wildcard Let's Encrypt. Chaque application a un HTTPS valide, le renouvellement est automatique et rien ne doit être ouvert. Le jeton d'API utilisé ne peut modifier que ce domaine.

### Supervision de sécurité

Wazuh collecte les événements de sécurité de mes machines, y cherche les vulnérabilités connues et alerte mon téléphone quand quelque chose de sérieux se produit. J'ai écrit des décodeurs et des règles pour le service d'authentification : des échecs de connexion répétés depuis une même adresse déclenchent une seule alerte claire. J'ai aussi écarté les faux positifs, car un canal d'alerte qui crie au loup finit ignoré.

Deux machines virtuelles jetables servent de laboratoire : je lance une attaque depuis l'une, puis je vérifie ce que l'autre et le SIEM ont vu.

### Des sauvegardes déjà restaurées

Le Raspberry Pi est sauvegardé chaque jour sur le serveur avec restic, chiffré avant l'envoi. Des snapshots ZFS sur le serveur protègent ces copies : un client compromis pourrait supprimer ses propres sauvegardes, mais pas les snapshots. J'ai testé une restauration complète et l'ai comparée aux données réelles, car une sauvegarde jamais testée n'est qu'un espoir.

### Les changements passent par Git

Chaque push lance un pipeline GitHub Actions : vérification du YAML, des scripts shell et des workflows, validation de chaque fichier compose et recherche de secrets exposés. Renovate ouvre les pull requests de mise à jour chaque semaine. Il ne fusionne et ne déploie jamais : je lis les notes de version, je fusionne, puis j'applique moi-même le changement sur la machine.

### Ce que j'ai appris

- **Figer, puis automatiser.** Les mises à jour sont devenues une routine une fois que chaque image avait une version exacte et chaque changement un diff.
- **Prévoir le redémarrage.** Une configuration qui marche aujourd'hui n'est pas terminée tant qu'elle ne revient pas seule après un redémarrage.
- **Écrire le pourquoi.** Le dépôt garde la raison de chaque règle, ce qui m'a évité de répéter des erreurs des mois plus tard.`,
    timeline: "En continu",
  },
};
