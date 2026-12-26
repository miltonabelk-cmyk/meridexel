import Doc from "@/components/Doc";
import Form from "./Form";
import {meta} from "@/lib/posts";
export const metadata=meta("Contact","Contact the Meridexel team.","/contact");
const email=process.env.NEXT_PUBLIC_CONTACT_EMAIL||"hello@meridexel.com";
export default function Page(){return <Doc title="Contact us"><p>Email <a href={`mailto:${email}`}>{email}</a> or use the form.</p><Form email={email}/></Doc>}
