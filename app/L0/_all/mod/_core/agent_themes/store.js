import { loadAppearanceSettings, saveAppearanceSettings, loadThemeManifest } from "/mod/_core/agent_themes/storage.js";

const DEFAULT_SKIN_ID = "tron";

const model = {
  skins: [],
  customSkins: [],
  currentSkinId: DEFAULT_SKIN_ID,
  loading: false,

  async init() {
    if (this.loading) return;
    this.loading = true;

    try {
      const [manifest, settings] = await Promise.all([
        loadThemeManifest(),
        loadAppearanceSettings()
      ]);

      this.skins = manifest.skins || [];
      this.customSkins = settings.customSkins || [];
      this.currentSkinId = settings.currentSkinId || DEFAULT_SKIN_ID;
      
      // Fallback for legacy format if a single custom skin was saved
      if (settings.customSkinAsset && this.customSkins.length === 0) {
        this.customSkins.push({
          id: "custom_legacy",
          name: "Custom Skin",
          asset: settings.customSkinAsset
        });
        if (settings.currentSkinId === "custom") {
          this.currentSkinId = "custom_legacy";
        }
      }
    } catch (error) {
      console.error("[appearance-store] Failed to initialize", error);
    } finally {
      this.loading = false;
    }
  },

  get currentSkin() {
    const customMatch = this.customSkins.find(s => s.id === this.currentSkinId);
    if (customMatch) {
      return {
        id: customMatch.id,
        name: customMatch.name,
        asset: customMatch.asset,
        mask: "", // Removed strict mask; SVG transparency is handled natively via parsing
        pulseClass: "tron-pulse" // Keep the pulse for that premium feel
      };
    }
    return this.skins.find(s => s.id === this.currentSkinId) || this.skins.find(s => s.id === DEFAULT_SKIN_ID);
  },

  async setSkin(skinId) {
    this.currentSkinId = skinId;
    await this.save();
  },

  async uploadCustomSkin(dataUrl, filename = "Custom Skin") {
    const newId = "custom_" + Date.now();
    this.customSkins.push({
      id: newId,
      name: filename,
      asset: dataUrl
    });
    this.currentSkinId = newId;
    await this.save();
  },

  async deleteCustomSkin(skinId) {
    if (window.confirm("Are you sure you want to delete this skin?")) {
      this.customSkins = this.customSkins.filter(s => s.id !== skinId);
      if (this.currentSkinId === skinId) {
        this.currentSkinId = DEFAULT_SKIN_ID;
      }
      await this.save();
    }
  },

  async renameCustomSkin(skinId) {
    const skin = this.customSkins.find(s => s.id === skinId);
    if (skin) {
      const newName = window.prompt("Enter new name for skin:", skin.name);
      if (newName && newName.trim() && newName.trim() !== skin.name) {
        skin.name = newName.trim();
        await this.save();
      }
    }
  },

  async save() {
    try {
      await saveAppearanceSettings({
        currentSkinId: this.currentSkinId,
        customSkins: this.customSkins
      });
    } catch (error) {
      console.error("[appearance-store] Failed to save settings", error);
    }
  }
};

globalThis.space.fw.createStore("appearance", model);
