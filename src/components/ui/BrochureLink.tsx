import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/lib/site";
import { buttonClass, type ButtonVariant } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";

/** Company profile download (requirements: "Brochure download"). Tracked as brochure_download. */
export function BrochureLink({ t, variant = "outline", className = "" }: { t: Dictionary["common"]; variant?: ButtonVariant; className?: string }) {
  return (
    <a href={site.brochure.href} download={site.brochure.fileName} data-track="brochure_download" className={`${buttonClass(variant)} ${className}`}>
      <Icon name="download" className="size-5" />
      <span>
        {t.downloadBrochure}
        <span className="ms-2 text-xs font-medium opacity-75">{t.brochureMeta}</span>
      </span>
    </a>
  );
}
