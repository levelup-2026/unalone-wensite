import styles from "@/app/home.module.css";
import { Enquiry } from "@/components/sections/enquiry";
import { Toaster } from "sonner";

export const metadata = { title: "Contact Us | Unalone" };

export default function ContactPage() {
  return (
    <>
      <section id="consult"><div className={styles.contact}>
        <div>
          <h1>We’re Here to Help</h1>
          <p className={styles.lead}>Have questions or need guidance on your mental wellness journey? Reach out to the Unalone team through our contact form. We’re here to understand your concerns and help you take the next step towards better mental well-being.</p>
          <aside>For adults aged 18+.</aside>
        </div>
        <Enquiry />
      </div></section>
      <div className={styles.notifications}>
        <Toaster
          position="top-right"
          offset={20}
          mobileOffset={12}
          closeButton
          toastOptions={{
            unstyled: true,
            classNames: {
              toast: styles.notice,
              icon: styles.noticeIcon,
              closeButton: styles.dismiss,
            },
          }}
        />
      </div>
    </>
  );
}

