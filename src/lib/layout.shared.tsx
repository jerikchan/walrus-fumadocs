import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

/**
 * Shared layout configurations
 *
 * you can customise layouts individually from:
 * Home Layout: app/(home)/layout.tsx
 * Docs Layout: app/docs/layout.tsx
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
         <svg width="24" height="24" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_2569_37771)"><path d="M58.182 7.27319H21.8184V-2.47955e-05H58.182V7.27319Z" fill="#97F0E5"></path><path d="M58.182 80.0005H21.8184V72.7273H58.182V80.0005Z" fill="#97F0E5"></path><path d="M80 43.6365H0V36.3637H80V43.6365Z" fill="#97F0E5"></path><path d="M7.27295 21.8182V58.1819H0.000221729V21.8182H7.27295Z" fill="#97F0E5"></path><path d="M80 21.8182V58.1819H72.7273V21.8182H80Z" fill="#97F0E5"></path><path d="M14.5457 21.8181H7.27295V14.5454H14.5457V21.8181Z" fill="#97F0E5"></path><path d="M14.5457 65.4546H7.27295V58.1819H14.5457V65.4546Z" fill="#97F0E5"></path><path d="M21.8181 72.7273H14.5454V65.4546H21.8181V72.7273Z" fill="#97F0E5"></path><path d="M36.3635 72.7273H29.0908V65.4546H36.3635V72.7273Z" fill="#97F0E5"></path><path d="M50.909 72.7273H43.6362V65.4546H50.909V72.7273Z" fill="#97F0E5"></path><path d="M65.4544 72.7273H58.1816V65.4546H65.4544V72.7273Z" fill="#97F0E5"></path><path d="M21.8181 14.5454H14.5454V7.27268H21.8181V14.5454Z" fill="#97F0E5"></path><path d="M36.3635 14.5454H29.0908V7.27268H36.3635V14.5454Z" fill="#97F0E5"></path><path d="M50.909 14.5454H43.6362V7.27268H50.909V14.5454Z" fill="#97F0E5"></path><path d="M65.4544 14.5454H58.1816V7.27268H65.4544V14.5454Z" fill="#97F0E5"></path><path d="M29.0911 21.8181H21.8184V14.5454H29.0911V21.8181Z" fill="#97F0E5"></path><path d="M29.0911 65.4546H21.8184V58.1819H29.0911V65.4546Z" fill="#97F0E5"></path><path d="M58.1819 21.8181H50.9092V14.5454H58.1819V21.8181Z" fill="#97F0E5"></path><path d="M58.1819 65.4546H50.9092V58.1819H58.1819V65.4546Z" fill="#97F0E5"></path><path d="M72.7273 21.8181H65.4546V14.5454H72.7273V21.8181Z" fill="#97F0E5"></path><path d="M72.7273 65.4546H65.4546V58.1819H72.7273V65.4546Z" fill="#97F0E5"></path><path d="M43.6365 36.3635H36.3638V14.5453H43.6365V36.3635Z" fill="#97F0E5"></path><path d="M43.6365 65.4546H36.3638V43.6364H43.6365V65.4546Z" fill="#97F0E5"></path><path d="M65.4544 36.3635H58.1816V21.8181H65.4544V36.3635Z" fill="#97F0E5"></path><path d="M65.4544 58.1819H58.1816V43.6364H65.4544V58.1819Z" fill="#97F0E5"></path><path d="M21.8181 36.3635H14.5454V21.8181H21.8181V36.3635Z" fill="#97F0E5"></path><path d="M21.8181 58.1819H14.5454V43.6364H21.8181V58.1819Z" fill="#97F0E5"></path></g><defs><clipPath id="clip0_2569_37771"><rect width="80" height="80" fill="white"></rect></clipPath></defs></svg>
          Walrus
        </>
      ),
    },
    // see https://fumadocs.dev/docs/ui/navigation/links
    links: [],
  };
}
