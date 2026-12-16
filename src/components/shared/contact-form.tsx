"use client";

import { useState } from "react";
import { EnvelopeSimpleIcon, WhatsappLogoIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { site, zonesIntervention } from "@/content/site";
import { telephoneValide } from "@/lib/telephone";
import { whatsappContactMessage, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const demandes = [
  "Installation de climatisation",
  "Entretien ou dépannage de climatisation",
  "Installation ou rénovation électrique",
  "Mise aux normes / panne électrique",
  "Plomberie / fuite d'eau / chauffe-eau",
  "Froid commercial / chambre froide",
  "Contrat de maintenance",
  "Autre demande",
];

const profils = ["Particulier", "Entreprise / commerce", "Syndic / gestionnaire d'immeuble"];

/* Champs sobres : fond blanc, bordure fine, hauteur confortable au pouce. */
const champ = "h-11 bg-white text-sm placeholder:text-subtil/60";
const libelle = "text-sm font-medium text-foreground";

/**
 * Formulaire de demande de devis ou d'intervention.
 *
 * Rien n'est envoyé à un serveur : le formulaire compose le message que le
 * visiteur envoie lui-même, par WhatsApp (action principale) ou par e-mail.
 * Pas de base de données, donc rien à sécuriser ni à purger.
 */
export function ContactForm() {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [profil, setProfil] = useState(profils[0]);
  const [zone, setZone] = useState(zonesIntervention[0]);
  const [service, setService] = useState(demandes[0]);
  const [message, setMessage] = useState("");
  const [tente, setTente] = useState(false);

  const nomOk = nom.trim().length >= 2;
  const telOk = telephoneValide(telephone);
  const emailOk = email.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const complet = nomOk && telOk && emailOk;

  const texte = whatsappContactMessage({ nom, telephone, email, profil, zone, service, message });
  const mailto =
    `mailto:${site.emailDevis}` +
    `?subject=${encodeURIComponent(`Demande — ${service}`)}` +
    `&body=${encodeURIComponent(texte)}`;

  function envoyer(canal: "whatsapp" | "email") {
    setTente(true);
    if (!complet) {
      const premier = !nomOk ? "contact-nom" : !telOk ? "contact-telephone" : "contact-email";
      document.getElementById(premier)?.focus();
      return;
    }
    if (canal === "whatsapp") {
      window.open(whatsappUrl(texte), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailto;
    }
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        envoyer("whatsapp");
      }}
    >
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-nom" className={libelle}>
            Nom complet <span aria-hidden className="text-subtil">*</span>
          </Label>
          <Input
            id="contact-nom"
            autoComplete="name"
            placeholder="Aminata Diop"
            required
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            aria-invalid={tente && !nomOk}
            className={champ}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-telephone" className={libelle}>
            Téléphone <span aria-hidden className="text-subtil">*</span>
          </Label>
          <Input
            id="contact-telephone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="77 123 45 67"
            required
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            aria-invalid={tente && !telOk}
            aria-describedby={tente && !telOk ? "contact-telephone-erreur" : undefined}
            className={cn(champ, "tnum")}
          />
          {tente && !telOk && (
            <p id="contact-telephone-erreur" className="text-xs font-medium text-destructive">
              Numéro sénégalais attendu : 9 chiffres commençant par 7.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email" className={libelle}>
            E-mail <span className="font-normal text-subtil">(facultatif)</span>
          </Label>
          <Input
            id="contact-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="vous@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={tente && !emailOk}
            aria-describedby={tente && !emailOk ? "contact-email-erreur" : undefined}
            className={champ}
          />
          {tente && !emailOk && (
            <p id="contact-email-erreur" className="text-xs font-medium text-destructive">
              Adresse e-mail invalide.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-profil" className={libelle}>
            Vous êtes
          </Label>
          <NativeSelect
            id="contact-profil"
            value={profil}
            onChange={(e) => setProfil(e.target.value)}
            className="w-full [&_select]:h-11 [&_select]:bg-white"
          >
            {profils.map((p) => (
              <NativeSelectOption key={p} value={p}>
                {p}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-service" className={libelle}>
            Type de demande
          </Label>
          <NativeSelect
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full [&_select]:h-11 [&_select]:bg-white"
          >
            {demandes.map((d) => (
              <NativeSelectOption key={d} value={d}>
                {d}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-zone" className={libelle}>
            Zone d&apos;intervention
          </Label>
          <NativeSelect
            id="contact-zone"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className="w-full [&_select]:h-11 [&_select]:bg-white"
          >
            {zonesIntervention.map((z) => (
              <NativeSelectOption key={z} value={z}>
                {z}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="contact-message" className={libelle}>
            Message <span className="font-normal text-subtil">(facultatif)</span>
          </Label>
          <Textarea
            id="contact-message"
            rows={4}
            placeholder="Décrivez votre besoin : équipement concerné, symptômes, délai souhaité…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="min-h-28 bg-white text-sm placeholder:text-subtil/60"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtil">
          <span aria-hidden>*</span> Champs obligatoires. Aucune donnée n&apos;est enregistrée sur ce site.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="button" variant="outline" size="lg" onClick={() => envoyer("email")}>
            <EnvelopeSimpleIcon data-icon="inline-start" aria-hidden />
            Par e-mail
          </Button>
          <Button type="submit" size="lg">
            <WhatsappLogoIcon data-icon="inline-start" aria-hidden />
            Envoyer sur WhatsApp
          </Button>
        </div>
      </div>

      {tente && !complet && (
        <p role="status" className="mt-4 text-sm font-medium text-destructive">
          Vérifiez les champs signalés pour envoyer la demande.
        </p>
      )}
    </form>
  );
}
