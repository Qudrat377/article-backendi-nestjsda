import { BaseEntity } from "src/database/base.entity";
import { Article } from "src/module/article/entities/article.entity";
import { Tag } from "src/module/tags/entities/tag.entity";
import { UserRole } from "src/shared/constants/user.role";
import { Column, Entity, OneToMany} from "typeorm";

@Entity({name: "auth"})
export class Auth extends BaseEntity {
    @Column({nullable: true})
    username: string;

    @Column()
    email: string;

    @Column({nullable: true})
    password: string;

    @Column({default: 0,})
    otp: string;

    @Column({type: "bigint", nullable: true})
    otpTime: number;

    @Column({default: UserRole.USER})
    role: UserRole;

    // extra info 
    @Column({nullable: true})
    firstname?: string;

    @Column({nullable: true})
    lastname?: string;

    @Column({nullable: true})
    profilePicture?: string;

    @Column({nullable: true})
    accessToken?: string;

    @Column({nullable: true})
    bio?: string;

    // relations
    @OneToMany(() => Article, (article) => article.author)
    articles: Article[];

    // relations
    @OneToMany(() => Tag, (tag) => tag.createdBy)
    tags: Tag[];
}
