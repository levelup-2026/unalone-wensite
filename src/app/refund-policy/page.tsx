import { Policy } from "@/components/policy";

export const metadata = { title: "Refund Policy | Unalone" };

export default function Page() {
  return (
    <Policy>
      <p>Unalone</p>
      <h1>Refund Policy</h1>
      <p>At Unalone, we work on a one-time payment model, where you will never have to renew the same plan again if you enroll for 4 months.</p>
      <p>The work that Unalone consulting does on behalf of our clients is a non-tangible piece of intellectual property. Once the work has started, we can never get that back and you can never return it to us. It’s yours forever. For this reason, we do not offer refunds once the evaluation phase has been completed.</p>
      <p>You can take a screenshot or download the receipt through the online payment gateway if needed, and this online receipt is a sufficient acknowledgment — no other receipt will be issued or necessary.</p>
      <p>In case of non-payment of any installment, the services will be stopped with immediate effect. Tokens are non-refundable.</p>
    </Policy>
  );
}
