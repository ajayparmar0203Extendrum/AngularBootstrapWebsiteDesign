import { Routes } from '@angular/router';
import { HeaderComponent } from './Components/header/header.component';
import { HeroComponent } from './Components/hero/hero.component';
import { ClientComponent } from './Components/client/client.component';
import { AboutComponent } from './Components/about/about.component';
import { WhyUsSectionComponent } from './Components/why-us-section/why-us-section.component';
import { SkillsComponent } from './Components/skills/skills.component';
import { ServicesComponent } from './Components/services/services.component';
import { CtaComponent } from './Components/cta/cta.component';
import { PortfolioComponent } from './Components/portfolio/portfolio.component';
import { TeamComponent } from './Components/team/team.component';
import { PricingComponent } from './Components/pricing/pricing.component';
import { ContactusComponent } from './Components/contactus/contactus.component';
import { FooterComponent } from './Components/footer/footer.component';
import { LoginComponent } from './Components/login/login.component';

export const routes: Routes = [

    {
        path:'header',
        component:HeaderComponent
    },
    {
        path:'hero',
        component:HeroComponent
    },
    {
        path:'client',
        component:ClientComponent
    },
    {
        path:'about',
        component:AboutComponent
    
    },
    {
        path:'why-us-section',
        component:WhyUsSectionComponent
    },
    {
        path:'skills',
        component:SkillsComponent
    },
    {
        path:'services',
        component:ServicesComponent
    },
    {
        path:'cta',
        component:CtaComponent
    },
    {
        path:'portfolio',
        component:PortfolioComponent
    },
    {
        path:'team',
        component:TeamComponent
    },
    {
        path:'pricing',
        component:PricingComponent
    },
    {
        path:'contactus',
        component:ContactusComponent
    },
    {
        path:'footer',
        component:FooterComponent
    },
    {
        path:'login',
        component:LoginComponent
    }
];
