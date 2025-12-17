#!/usr/bin/env node

async function githubActivity(username){

    if (!username){
        console.log("Please provide a Username");
        process.exit(1);
    }

    
    const response = await fetch(`https://api.github.com/users/${username}/events`, {
        headers: {
            'Accept': 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'User-Agent': 'github-activity-cli'
        }
    });

    if (!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`);
    } else {
        console.log('GitHub Activity Output: -----------------------')
    }

    const data = await response.json();

    if (data.length === 0){
        console.log(`There is no Github Activity for ${username}`);
    }

    data.forEach(activity => {

        if (activity.type === "PushEvent") {
                console.log(`- Pushed commits to ${activity.repo.name}`);
        } else if (activity.type === 'IssuesEvent'){
            console.log(`- A new issue ${activity.payload.action} in ${activity.repo.name}`)
        } else if (activity.type === 'DeleteEvent'){
            console.log(`- Deleted ${activity.payload.ref_type} in ${activity.repo.name}`)
        } else if (activity.type === 'WatchEvent'){
            console.log(`- Started ${activity.repo.name} repository`)
        } else if (activity.type === 'ForkEvent'){
            console.log(`- Forked ${activity.repo.name} repository`)
        } else if (activity.type === 'PullRequestReviewEvent'){
            console.log(`- Pull Request ${activity.payload.action} in ${activity.repo.name}`)
        } else if (activity.type === 'PullRequestReviewCommentEvent'){
            console.log(`- Created Pull Request Review comment in ${activity.repo.name}`)
        };
    })

}

const username = process.argv[2]

githubActivity(username).catch(error => {
    console.error(error.message);
    process.exit(1);
}) 