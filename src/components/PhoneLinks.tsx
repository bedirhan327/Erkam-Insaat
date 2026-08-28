import { company } from "@/data/company";

type PhoneLinksProps = {
  className?: string;
  linkClassName?: string;
  inline?: boolean;
};

export function PhoneLinks({
  className,
  linkClassName = "transition hover:text-gold",
  inline = false,
}: PhoneLinksProps) {
  if (inline) {
    return (
      <span className={className}>
        {company.phones.map((phone, index) => (
          <span key={phone.href}>
            {index > 0 && " veya "}
            <a href={phone.href} className={linkClassName}>
              {phone.display}
            </a>
          </span>
        ))}
      </span>
    );
  }

  return (
    <div className={className}>
      {company.phones.map((phone) => (
        <a key={phone.href} href={phone.href} className={`block ${linkClassName}`}>
          {phone.display}
        </a>
      ))}
    </div>
  );
}
