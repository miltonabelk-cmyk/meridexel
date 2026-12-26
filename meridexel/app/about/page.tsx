import Doc from "@/components/Doc";
import {meta} from "@/lib/posts";
export const metadata=meta("About Meridexel","About Meridexel for Meridexel.","/about");
const email=process.env.NEXT_PUBLIC_CONTACT_EMAIL||"hello@meridexel.com";
export default function Page(){return <Doc title="About Meridexel">
<p>Meridexel publishes practical guides, opportunity tips and free tools, with a focus on Tanzania.</p><p>We are independent and not a government agency, employer or mobile money provider. Always confirm requirements with the official source. Tell us about mistakes and we will review them.</p>
<p>Contact: <a href={`mailto:${email}`}>{email}</a></p></Doc>}
