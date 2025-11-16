import { ActionPanel, Action, List, Icon, Color } from "@raycast/api";
import { useState, useEffect } from "react";
import { readFileSync } from "fs";
import { join } from "path";

interface QuickLink {
  name: string;
  url: string;
  description: string;
  keywords: string[];
}

interface Category {
  name: string;
  icon: string;
  links: QuickLink[];
}

interface QuickLinksData {
  version: string;
  lastUpdated: string;
  categories: Category[];
}

export default function Command() {
  const [data, setData] = useState<QuickLinksData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadQuickLinks();
  }, []);

  function loadQuickLinks() {
    try {
      // Path to quick-links configuration
      const configPath = join(__dirname, "../../../quick-links/links.json");
      const fileContent = readFileSync(configPath, "utf-8");
      const linksData: QuickLinksData = JSON.parse(fileContent);
      setData(linksData);
    } catch (error) {
      console.error("Failed to load quick links:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <List isLoading={isLoading} searchBarPlaceholder="Search quick links...">
      {data?.categories.map((category) => (
        <List.Section key={category.name} title={`${category.icon} ${category.name}`}>
          {category.links.map((link) => (
            <List.Item
              key={link.url}
              title={link.name}
              subtitle={link.description}
              icon={{ source: Icon.Link, tintColor: Color.Blue }}
              keywords={link.keywords}
              actions={
                <ActionPanel>
                  <Action.OpenInBrowser url={link.url} />
                  <Action.CopyToClipboard
                    title="Copy URL"
                    content={link.url}
                    shortcut={{ modifiers: ["cmd"], key: "c" }}
                  />
                  <Action
                    title="Reload Links"
                    icon={Icon.ArrowClockwise}
                    onAction={loadQuickLinks}
                    shortcut={{ modifiers: ["cmd"], key: "r" }}
                  />
                </ActionPanel>
              }
            />
          ))}
        </List.Section>
      ))}
    </List>
  );
}
