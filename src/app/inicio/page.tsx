import CombLogo from "@/assets/comb-ai.svg"
import EmailCard from "@/components/email/email-card";
import DataTable from "@/components/data/data-table";
import CompanyCard from "@/components/company/company-card";
import ConfigurationCard from "@/components/config/configuration-card";
import SaveDataButton from "@/components/layout/save-data-button";
import {CombToaster} from "@/components/layout/toaster";

export default function Inicio() {
    return <div className={"h-screen w-screen flex flex-row"}>
        <main className="flex w-full gap-4 h-screen max-h-[900] p-4">
            <CompanyCard/>
            <EmailCard/>
            <DataTable/>
        </main>
        <CombToaster/>
        <nav className="max-w-2xl flex flex-col py-2 px-4 w-fit bg-card items-center justify-between">
            <div className={"flex items-center gap-1 justify-baseline"}>
                <CombLogo className="w-5 h-auto rotate-180"/>
                {/*<p className={"font-bold text-lg mb-1"}>comb</p>*/}
            </div>
            {/*<p className={"text-sm"}>v0.0.4 made by @awahiid</p>*/}
            <div className={"flex flex-col items-center gap-2"}>
                <ConfigurationCard/>
                <SaveDataButton/>
            </div>
        </nav>
    </div>
}