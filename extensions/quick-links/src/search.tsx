import { ActionPanel, Action, List, Icon, Color } from "@raycast/api";
import { useState, useEffect } from "react";
import { readFileSync } from "fs";
import { join } from "path";

interface QuickLink {
  name: string;
  url: string;
  description: string;
  keywords: string[];
  category: string;
}

interface QuickLinksData {
  version: string;
  lastUpdated: string;
  categories: Array<{
    name: string;
    icon: string;
    links: Array<{
      name: string;
      url: string;
      description: string;
      keywords: string[];
    }>;
  }>;
}

export default function SearchCommand() {
  const [links, setLinks] = useState<QuickLink[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAndFlattenLinks();
  }, []);

  function loadAndFlattenLinks() {
    try {
      const configPath = join(__dirname, "../../../quick-links/links.json");
      const fileContent = readFileSync(configPath, "utf-8");
      const data: QuickLinksData = JSON.parse(fileContent);

      // Flatten all links with category info
      const allLinks: QuickLink[] = [];
      data.categories.forEach((category) => {
        category.links.forEach((link) => {
          allLinks.push({
            ...link,
            category: `${category.icon} ${category.name}`,
          });
        });
      });

      setLinks(allLinks);
    } catch (error) {
      console.error("Failed to load quick links:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <List isLoading={isLoading} searchBarPlaceholder="Search all links...">
      {links.map((link) => (
        <List.Item
          key={link.url}
          title={link.name}
          subtitle={link.description}
          accessories={[{ text: link.category }]}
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
                onAction={loadAndFlattenLinks}
                shortcut={{ modifiers: ["cmd"], key: "r" }}
              />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}
