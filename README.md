# n8n-nodes-dataxapi

Build a daily Douyin hot list, export Xiaohongshu comments or send new WeChat articles to Feishu with [DataXAPI](https://dataxapi.com/?ref=n8n). A page of Douyin comments costs $0.002. You can also collect product prices, search results, app reviews and job listings. Check the [live catalog and unit prices](https://dataxapi.com/apis/?ref=n8n) before making a paid call.

Pay per call. Failed calls are free. Eligible new accounts get $0.10 in trial credit without a card. Top up by card, Alipay or WeChat Pay on desktop.

Choose a preset for Douyin comments, Xiaohongshu notes or WeChat articles. For other data, use **Any Endpoint → Find** to look up an ID and parameters, then **Call** for a synchronous request. Use a DataXAPI key without signing in to the target platform. Select **One Item per Page** to read the amount in USD from `billing.amount`.

Source: <https://github.com/data-x-api/n8n-nodes-dataxapi> · Contact: support@dataxapi.com · In Chinese: [README.zh-CN.md](https://github.com/data-x-api/n8n-nodes-dataxapi/blob/main/README.zh-CN.md)

## Installation

In n8n, open **Settings → Community Nodes → Install** and enter `n8n-nodes-dataxapi`.

See the [community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

1. Create an API key at <https://dataxapi.com/console/keys/?ref=n8n>.
2. In n8n, add a **DataXAPI API** credential and paste the key (it starts with `dx_`).
3. n8n tests the credential with `GET https://api.dataxapi.com/v1/account`, which is free.

## Social media workflows

Prices below are in USD as of 2027-01-01. Each new page is a separate call. Use **One Item per Page** to check the receipt and **One Item per Result** to pass individual records to the next node.

### How do I collect and analyze the Douyin hot list every day?

DataXAPI returns ranked search terms and heat scores without a Douyin login. Run `douyin.trends.list` once ($0.002), keep the top three terms by rank and pass each name to `douyin.videos.search` ($0.02 per page). Use Schedule Trigger to save a daily snapshot. One page per term costs $0.062 including the board. Compare ranks by term and group the videos by topic.

### How do I export public comments from multiple videos and notes?

DataXAPI reads public comments and timestamps without signing in to Douyin or Xiaohongshu. Map each video ID to `douyin.videos.comments.list` ($0.002 per page) or each note ID to `xiaohongshu.notes.comments.list` ($0.02 per page). Disable Return All, set a result limit, and deduplicate by platform, post ID and comment ID. A result limit can span several pages.

### How do I send only new WeChat articles to Feishu?

DataXAPI lists public article titles, timestamps and links without a WeChat login. Schedule `wechat_mp.accounts.articles.list` with the original account ID ($0.02 per page) and page back to the last saved link. Keep the first run as a baseline. Send new links through a Feishu bot and mark them as sent only after delivery succeeds.

### Can a small team monitor brand mentions on a budget?

DataXAPI returns public Weibo posts matching a brand name without a Weibo login. Use `weibo.posts.search` with the brand as `query` ($0.002 per page). Five terms, twice daily, one page each for 30 days cost $0.60 in data fees. Filter duplicate posts before sending an alert.

## Operations

To search the US App Store for coffee apps, select *Any Endpoint → Call*, enter `app_store.apps.search` as the endpoint ID and use `{"query":"coffee","region":"us"}` as the JSON parameters. Turn off Return All, set Limit to 1 and check the [price](https://dataxapi.com/apis/app_store/apps/search/?ref=n8n) before running the workflow.

<!-- operations:start -->
| Resource | Operation | What it returns | Price |
|---|---|---|---|
| Xiaohongshu (RedNote) | Note Search | Search Xiaohongshu notes by terms: title, text, author, engagement counts, images, and a link that opens. Each says whether it is a brand partnership note on record. By relevance, newest, most liked, most commented or most saved; video or image notes only; published in the last day, week or half year. | from $0.02 a call |
| Douyin | Video Search | Search Douyin videos by terms, a page at a time, sorted by relevance, newest or most liked and filtered by time posted: caption, author with follower count, engagement counts. | from $0.02 a call |
| WeChat Official Account | Articles | Get a page of the articles a WeChat Official Account published, newest first: title, digest, link, time published. Each also says whether it was the lead article or one below, its format and cover. The page's articles tab by default; its videos or pictures tab when asked. | from $0.02 a call |
| Douyin | Video Comments | Get a page of comments on a Douyin video: text, commenter, likes, reply count, time posted. | from $0.002 a call |
| Douyin | Video Play Count | Get a Douyin video's counts as of now, by its ID: plays and likes. | from $0.002 a call |
| Douyin | Video Detail | Get one Douyin video or image post by ID or link: caption, author, engagement counts, time posted. | from $0.002 a call |
| Douyin | User Videos | Get a page of the videos a Douyin account has posted, newest first: caption, engagement counts, time posted. | from $0.002 a call |
| WeChat Official Account | Article Detail | Get one WeChat Official Account article by its link: title, text, time published, the account's name and IDs. It also says whether it was the lead article or one below, its format, cover, digest, byline, "read the original" link and the IP location it was posted from. | from $0.02 a call |
| Douyin | User Profile | Get a Douyin user's profile by account ID or profile link: name, handle, bio, follower, following and post counts, total likes, verification; in the full view also what the badge says, whether it is an organisation's or shop's (blue V), whether the profile has a product showcase, whether the account may sell live, and whether it is live now, with the room's ID. | from $0.002 a call |
| Xiaohongshu (RedNote) | Note Detail | Get one Xiaohongshu note by ID or link: title, text, author, engagement counts, images. It also says whether it is a brand partnership note on record. | from $0.02 a call |
| Douyin | User Search | Search Douyin accounts by terms, a page at a time: account ID, display name, avatar, follower count, post count, total likes. | from $0.002 a call |
| Douyin | Trend-index Keyword Trends | Get the day-by-day search index and composite index of a keyword, or of one to five keywords at once, on Douyin over a date range, from the Douyin index, with the daily averages of the period, of the one before and of a year earlier. An index is the platform's score of volume, not a count of searches; days are calendar days in China time (UTC+8). | from $0.006 a call |
| Douyin | Hot Search Board | Get a Douyin hot list: hot searches, rising topics, topic ranking, top search terms or the music chart, with rank and heat. | from $0.002 a call |
| WeChat Search | Articles and Videos | Get a page of WeChat Search results for search terms: Official Account articles and Channels videos mixed, each saying in type whether it is an article or a video; by relevance, newest or hottest, filtered by time posted, or articles only or videos only: title or description, the source account's name, time published, an article's link (with a band of reads on some), a video's likes and saves. WeChat Search gives no account ID. | from $0.02 a call |
| WeChat Channels | Video Search | Get a page of WeChat Channels videos for search terms through WeChat Search, by relevance, newest or hottest, filtered by time posted: description, the account's name and avatar, time published, likes and saves, length, cover. WeChat Search gives no account ID, and a video's ID is an encrypted one starting with export/: given as export_id to wechat_channels.videos.get it yields the numeric ID, the video file's address and the key that decrypts it; it expires, so use it soon. | from $0.02 a call |
| WeChat Official Account | Live Search | Find WeChat Official Accounts and service accounts for search terms through WeChat Search, closest first, possibly followed by less related ones: original ID, WeChat ID, name, bio, avatar, whether verified, owner, number of original articles. Charged per call; no followers or reads, for estimates of those use wechat_mp.accounts.search. | from $0.02 a call |
| WeChat Channels | Video Detail | Get one WeChat Channels video by its ID, a search result's export/ ID or its share link: description, author, time published, likes, comments, forwards, saves, and the video file's address with the key that decrypts it. | from $0.02 a call |
| Xiaohongshu (RedNote) | Note Comments | Get a page of top-level comments on a Xiaohongshu note by ID or link, newest first or hottest first: text, commenter, likes, reply count, time posted. | from $0.02 a call |
| WeChat Channels | Account Videos | Get a page of the videos a WeChat Channels account published, newest first, by the account's ID: description, time published, likes, comments, forwards, saves, length. | from $0.02 a call |
| Xiaohongshu (RedNote) | User Notes | Get a page of the notes a Xiaohongshu account posted, by user ID or profile link: title, text, engagement counts, images, whether pinned. | from $0.02 a call |
| Weibo | Realtime Search | Get a page of Weibo posts for search terms, newest first: text (a long post is cut short here), author and follower count, likes, comments, reposts, video plays, pictures, topics. | from $0.002 a call |
| Bilibili | Video Search | Get a page of Bilibili videos for search terms, by relevance, newest or most played: title, uploader, views, likes, saves, comments, length. | from $0.002 a call |
| Xiaohongshu (RedNote) | User Profile | Get a Xiaohongshu account by user ID or profile link: name, handle, bio, follower, following and note counts, verification, and the gender and region its profile shows. | from $0.02 a call |
| Xiaohongshu (RedNote) | PGY Keyword Search Index | Get a keyword's day-by-day search index on Xiaohongshu over about the last three months, from the platform's creator marketplace, with each day's notes about the keyword and how often they were shown, read and engaged with. The platform sets the period; it cannot be chosen. The search index is the platform's index, not a count of searches; days are calendar days in China time (UTC+8). | from $0.04 a call |
| WeChat Official Account | Article Stats | Get the current counts of a WeChat Official Account article by its long link: reads, likes, recommends, shares, saves, comments. | from $0.02 a call |
| WeChat Channels | Video Comments | Get a page of top-level comments on a WeChat Channels video by its ID: text, commenter, likes, time posted, IP location. | from $0.02 a call |
| Douyin | Trend-index Related Keywords | Get the keywords related to a keyword on Douyin in one week, from the platform's own keyword tool: those searched together with it and those that appear with it in content, each with its relevance, its place by relevance, its search index and its composite index. An index is the platform's score of volume, not a count of searches. | from $0.002 a call |
| Zhihu | Content Search | Get a page of Zhihu answers and articles matching a search; either kind alone, by relevance, newest or most upvoted. | from $0.002 a call |
| Kuaishou | Video Search | Search Kuaishou posts by terms, a page at a time, sorted newest or most liked first and filtered by time posted and video length: caption, author, play and engagement counts, time posted, whether it is a video or a photo set, and a video's length. | from $0.02 a call |
| Douyin | Xingtu Creator Search | Search Douyin creators on Xingtu by words in their name, filtered by followers, expected CPM (in yuan) and gender, or ordered by expected CPM, lowest first:Xingtu creator ID, name, location, content categories, followers; in the full view also what an integrated and a custom video cost, expected CPMs (in yuan), expected views, the last 30 days' interaction and completion ratios and median views, the e-commerce level, gender and content labels. The creator ID the other Xingtu endpoints take comes from here. | from $0.004 a call |
| TikTok | Video Search | Search TikTok videos by keyword, 30 a page; sort by relevance, likes or time posted, and limit how recently they were posted. | from $0.002 a call |
| YouTube | Video Transcript | Get the transcript of a YouTube video by ID or link: the whole text and timed segments. lang chooses the language of the captions. | from $0.002 a call |
| X (Twitter) | Post Search | Find X posts by search terms, most popular or newest first; the terms may use X's own search operators, such as from:handle. | from $0.002 a call |
| Reddit | Post Search | Get a page of Reddit posts matching a search, by relevance, newest or top score, optionally within a period. | from $0.002 a call |
| Any Endpoint | Find | Endpoints for a need described in plain words, with price and parameters | free |
| Any Endpoint | Call | A synchronous endpoint by ID | that endpoint's price |

Call accepts synchronous endpoints. For jobs such as ChatGPT answers with citations, use [MCP](https://dataxapi.com/mcp/?ref=n8n) to request a quote and submit the job.
<!-- operations:end -->

Live prices are on each endpoint's page at [dataxapi.com/apis](https://dataxapi.com/apis/?ref=n8n).

Common settings:

- **Return All** and **Limit** (default 50): the node follows the pages itself, until it has *Limit* results or, with *Return All*, to the last page. It stops early if the API repeats a cursor or a page brings nothing new. Each page is one call and is charged as one call.
- **Output**: *One Item per Result* (each post, comment or account becomes an n8n item) or *One Item per Page* (each call becomes one item with `endpoint`, `params`, `data`, `page`, `billing` and `warnings`).
- **Options**: each operation's optional fields (sort, time range, filters and so on) are in its *Options* collection.

Workflows saved with versions 0.1 and 0.2 of this node keep their node version 1 (Max Pages, Start Cursor, every field on the form) and run as before. A node added from 0.3 on is version 2.

Errors stop the node with the DataXAPI error code and whether anything was charged; with **Continue On Fail** they become output items instead.

## What you can build

- **Competitors' new WeChat articles into a sheet**: Schedule Trigger at 9:00 → WeChat Official Account *Articles* → a Code node drops the ones seen before → Google Sheets append. From $0.02 per call for one page.
- **Xiaohongshu brand mentions, daily**: *Note Search* for your brand, sort `latest` → *Note Comments* on the most liked notes → an AI node sorts praise, complaints and questions → Slack or Feishu.
- **Check demand before picking a topic**: Douyin *Trend-index Keyword Trends* for one to five keywords' daily search index → *Trend-index Related Keywords* → an AI node says which are rising.
- **As an AI agent tool**: attach the node to an AI Agent and let the model fill fields with `{{ $fromAI('query', 'keywords to search for') }}`. For synchronous endpoints, give the agent *Any Endpoint → Find* (free) and *Call*, or DataXAPI's remote MCP server (`https://api.dataxapi.com/mcp`) through the MCP Client Tool.

Importable workflows are in [templates/](https://github.com/data-x-api/n8n-nodes-dataxapi/blob/main/templates/README.md).

## Develop and test locally

Requires Node.js 22 or later.

Install dependencies with `npm ci`. Run `npm test` to build and test offline and `npm run lint` to check the node.

The operations are written by `scripts/generate-operations.mjs` from DataXAPI's live catalog; run it again when the catalog or prices change.

## License

[MIT](LICENSE.md)
