import { gql } from "graphql-tag"

export const typeDefs = gql`

    type Student {
        regno: String!
        name: String!
        marks: [Mark!]!
    }

    type Head {
        hid: Int!
        headname: String!
        total: Int!
    }

    type Grade {
        _id: ID!
        gradeid: Int!
        start: Int!
        end: Int!
        grade: String!
        gpa: Float!
    }

    type Mark {
        _id: ID!
        mid: Int!
        regno: String!
        hid: Int!
        marks: Float!
        student: Student
        head: Head
    }

    type Query{
        students: [Student!]!
        marks: [Mark!]!
        student(regno: String!): Student!
        heads: [Head!]!
        grades: [Grade!]!
        head(hid: Int!): Head
        grade(gradeid: Int!): Grade
    }

    type Mutation {
        updateMark(mid: Int!, mark: Float!): Mark
    }

`