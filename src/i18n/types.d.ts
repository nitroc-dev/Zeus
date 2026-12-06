import type messages from "../../messages/en.json";

// Types next-intl's useTranslations/getTranslations keys against the English
// messages, so a misspelt or removed key fails the build.
declare module "next-intl" {
  interface AppConfig {
    Messages: typeof messages;
  }
}
