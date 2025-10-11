import { UserConfig } from "./src/config"

const userConfig: UserConfig = {
    base_url: "https://ck-notes.pages.dev/",
    mount: {
        manual: false,
        page_url: 'https://qiekn.notion.site/Notion-Hugo-289f4d0156e1811d9d18d2d28e76bb45',
        pages: [
            // {
            //     page_id: '<page_id>',
            //     target_folder: 'path/relative/to/content/folder'
            // }
            {
                page_id: '289f4d0156e1811d9d18d2d28e76bb45',
                target_folder: '.'
            }
        ],
        databases: [
            // {
            //     database_id: '<database_id>',
            //     target_folder: 'path/relative/to/content/folder'
            // }
            {
                database_id: '289f4d0156e181ab8c7de41f605ccd01',
                target_folder: '.'
            }
        ],
    }
}

export default userConfig;
