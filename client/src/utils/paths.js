/**
 * @file Creates and exports the URL paths for linking between pages
 * @module client/src/utils/paths.js
 * @author Max Fylan
 */

export const communityPath = (name) => `/r/${name}`;

// The post page URL needs the community's name, which feed posts carry
export const postPath = (post) => `/r/${post.community.name}/comments/${post._id}`;
