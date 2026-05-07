import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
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
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    HeaderComponent,
    HeroComponent,
    ClientComponent,
    AboutComponent,
    WhyUsSectionComponent,
    SkillsComponent,
    ServicesComponent,
    CtaComponent,
    PortfolioComponent,
    TeamComponent,
    PricingComponent,
    ContactusComponent,
    FooterComponent,
    LoginComponent

  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularBootstrapWebsiteDesign';
}
