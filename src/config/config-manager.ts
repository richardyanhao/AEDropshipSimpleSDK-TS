import * as dotenv from 'dotenv';
import * as path from 'path';

/**
 * Configuration manager for loading and managing SDK configuration
 */
export class ConfigManager {
  private static configLoaded = false;

  /**
   * Load configuration from environment variables or config file
   * @param configFile Optional path to configuration file
   */
  public static loadConfig(configFile?: string): void {
    if (!ConfigManager.configLoaded) {
      // Load from .env file if it exists
      if (configFile) {
        dotenv.config({ path: configFile });
      } else {
        // Try to load from default .env file
        dotenv.config();
      }

      ConfigManager.configLoaded = true;
    }
  }

  /**
   * Get configuration property value
   * @param key Configuration key
   * @param defaultValue Default value if key not found
   * @returns Configuration value
   * @throws Error if required configuration is missing
   */
  public static getProperty(key: string, defaultValue?: string): string {
    ConfigManager.loadConfig();

    const value = process.env[key] || defaultValue;
    if (value === undefined) {
      throw new Error(`Required configuration '${key}' is missing`);
    }

    return value;
  }

  /**
   * Get client ID from configuration
   * @returns Client ID
   */
  public static getClientId(): string {
    return ConfigManager.getProperty('CLIENT_ID');
  }

  /**
   * Get client secret from configuration
   * @returns Client secret
   */
  public static getClientSecret(): string {
    return ConfigManager.getProperty('CLIENT_SECRET');
  }
}
