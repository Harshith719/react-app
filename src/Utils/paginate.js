import _ from 'lodash'

export default function getCurrentPage(allPages, currentPage, pageSize) {
    const startIndex = (currentPage - 1) * pageSize;

    return _(allPages).slice(startIndex).take(pageSize).value();
}