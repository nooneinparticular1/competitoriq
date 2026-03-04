export type WebsiteInfo = {
  title?: string;
  description?: string;
  headings: string[];
  links: string[];
};

export async function fetchPublicWebsiteInfo(_url: string): Promise<WebsiteInfo> {
  void _url;
  return {
    headings: [],
    links: [],
  };
}
