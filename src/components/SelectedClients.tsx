import React from "react";
import { clientsConfig } from "@/config/clients";
import { EditorialReveal } from "@/components/MotionPrimitives";

/**
 * Prestigious minimalist Selected Clients showcase.
 * Controlled by `clientsConfig.showSelectedClients` and individual `client.enabled` flags.
 */
export function SelectedClients() {
  if (!clientsConfig.showSelectedClients) {
    return null;
  }

  const authorizedClients = clientsConfig.clients.filter(
    (client) => client.enabled && client.logoSrc
  );

  if (authorizedClients.length === 0) {
    return null;
  }

  return (
    <section
      id="selected-clients"
      aria-labelledby="selected-clients-heading"
      className="bg-white py-24 lg:py-28 border-b border-[#E4E2DC]"
    >
      <div className="editorial-container">
        <EditorialReveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-ui text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#B79A67]">
              {clientsConfig.eyebrow}
            </p>
            <h2
              id="selected-clients-heading"
              className="mt-4 font-serif text-3xl sm:text-4xl text-[#091727] font-normal tracking-[-0.01em]"
            >
              {clientsConfig.headline}
            </h2>
            <div
              className="mt-6 mx-auto h-px w-16 bg-[#B79A67]/70"
              aria-hidden="true"
            />
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.12}>
          <ul className="mt-16 lg:mt-20 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-10 gap-y-12 items-center justify-items-center">
            {authorizedClients.map((client) => (
              <li
                key={client.id}
                className="flex items-center justify-center w-full py-2 px-3"
              >
                {client.logoSrc && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={client.logoSrc}
                    alt={client.name}
                    loading="lazy"
                    className={`${client.heightClass} w-auto max-w-[155px] object-contain grayscale contrast-125 opacity-80 hover:grayscale-0 hover:contrast-100 hover:opacity-100 transition-all duration-300`}
                  />
                )}
              </li>
            ))}
          </ul>
        </EditorialReveal>
      </div>
    </section>
  );
}
