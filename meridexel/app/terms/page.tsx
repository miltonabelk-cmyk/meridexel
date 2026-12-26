import Doc from "@/components/Doc";
import {meta} from "@/lib/posts";
export const metadata=meta("Terms of Service","Terms of Service for Meridexel.","/terms");
const email=process.env.NEXT_PUBLIC_CONTACT_EMAIL||"hello@meridexel.com";
export default function Page(){return <Doc title="Terms of Service">
<p>Last updated 26 December 2026. By using Meridexel you accept these terms.</p><h2>Information only</h2><p>Articles and calculator results are general estimates, not legal, tax or financial advice. Fees, rates and requirements change. Check official sources before acting.</p><h2>Acceptable use</h2><p>Do not misuse, disrupt or copy the site in bulk. Our content may be shared by link.</p><h2>Third parties and liability</h2><p>We are not responsible for external sites or advertisements. To the extent the law allows, the site is provided as is, without warranty. These terms are governed by the laws of Tanzania.</p>
<p>Contact: <a href={`mailto:${email}`}>{email}</a></p></Doc>}
