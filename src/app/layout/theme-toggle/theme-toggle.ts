import {Component, HostListener, OnInit, ViewEncapsulation} from '@angular/core';
import {themes} from '@shared/theming';
import {getKeyFromStorage, setKeyInStorage} from '@shared/local-storage';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.scss',
  encapsulation: ViewEncapsulation.None
})
export class ThemeToggle implements OnInit {
  selectedTheme: string = "";
  protected readonly Object = Object;
  protected readonly themes = themes;

  ngOnInit(): void {
    this.applyTheme(getKeyFromStorage("user_preference.theme") ?? "dark");
  }

  @HostListener("window:beforeunload")
  onBeforeUnload() {
    setKeyInStorage("user_preference.theme", this.selectedTheme);
    return true;
  }

  applyTheme(themeName: string) {
    if (this.selectedTheme) {
      document.body.classList.remove(this.selectedTheme);
    }
    this.selectedTheme = themeName;
    setKeyInStorage("user_preference.theme", this.selectedTheme);
    document.body.classList.add(this.selectedTheme);
  }

  onSelectChange(e: Event) {
    this.applyTheme((<HTMLSelectElement>e.currentTarget).value);
  }
}
