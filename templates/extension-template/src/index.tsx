import { ActionPanel, Action, List, showToast, Toast } from "@raycast/api";
import { useState, useEffect } from "react";

interface Item {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
}

export default function Command() {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize your extension
    loadItems();
  }, []);

  async function loadItems() {
    try {
      setIsLoading(true);

      // Your logic here
      const sampleItems: Item[] = [
        {
          id: "1",
          title: "Sample Item 1",
          subtitle: "This is a sample item",
          icon: "📝"
        },
        {
          id: "2",
          title: "Sample Item 2",
          subtitle: "Another sample item",
          icon: "✨"
        }
      ];

      setItems(sampleItems);

      await showToast({
        style: Toast.Style.Success,
        title: "Loaded successfully",
      });
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "Failed to load items",
        message: String(error),
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <List isLoading={isLoading} searchBarPlaceholder="Search items...">
      {items.map((item) => (
        <List.Item
          key={item.id}
          title={item.title}
          subtitle={item.subtitle}
          icon={item.icon}
          actions={
            <ActionPanel>
              <Action.CopyToClipboard
                title="Copy Title"
                content={item.title}
              />
              <Action
                title="Reload"
                onAction={loadItems}
                shortcut={{ modifiers: ["cmd"], key: "r" }}
              />
            </ActionPanel>
          }
        />
      ))}
    </List>
  );
}
